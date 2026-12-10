import { readFile, mkdir, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const languages = ['fr', 'en'];
const validDifficulties = new Set(['beginner', 'intermediate', 'advanced']);
const reservedPathIds = new Set(['en', 'guides', 'learn', 'library']);

function assertPublicId(id) {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id) || reservedPathIds.has(id)) {
    throw new Error(`Invalid or reserved path ID: ${id}`);
  }
}

function validatePathLessons(id, lessons, guides) {
  if (!Array.isArray(lessons) || !lessons.length || new Set(lessons).size !== lessons.length) {
    throw new Error(`Learning path ${id} must list distinct lessons in order`);
  }
  for (const lesson of lessons) {
    if (!Object.hasOwn(guides, lesson)) {
      throw new Error(`Learning path ${id} references an unpublished lesson: ${lesson}`);
    }
  }
}

function buildLearningPaths(configuration, categories, guides) {
  const catalogIds = new Set(configuration.categories.flatMap(({ catalogs }) => catalogs));
  const standaloneIds = new Set();
  const topics = new Set(categories.map(({ id }) => id));
  const standalonePaths = [];
  for (const {
    id,
    topicId,
    title,
    description,
    lessons,
    featured,
  } of configuration.learningPaths ?? []) {
    assertPublicId(id);
    if (catalogIds.has(id) || standaloneIds.has(id)) {
      throw new Error(`Duplicate learning path ID: ${id}`);
    }
    if (!topics.has(topicId)) throw new Error(`Unknown published topic ${topicId} for path ${id}`);
    if (languages.some((language) => !title?.[language] || !description?.[language])) {
      throw new Error(`Learning path ${id} requires titles and descriptions in both languages`);
    }
    validatePathLessons(id, lessons, guides);
    standaloneIds.add(id);
    standalonePaths.push({
      id,
      topicId,
      title,
      description,
      lessons,
      ...(featured && { featured: true }),
    });
  }

  const catalogLessons = configuration.catalogLessons ?? {};
  const catalogPaths = new Map();
  for (const { id: topicId, catalogs } of categories) {
    for (const { id, title, description, guides: catalogGuides } of catalogs) {
      let lessons;
      if (Object.hasOwn(catalogLessons, id)) {
        lessons = catalogLessons[id];
        validatePathLessons(id, lessons, guides);
      } else {
        lessons = catalogGuides.map((guide) => `${id}/${guide.id}`);
      }
      catalogPaths.set(id, { id, topicId, title, description, lessons });
    }
  }
  for (const id of Object.keys(catalogLessons)) {
    if (!catalogPaths.has(id)) throw new Error(`Unknown published catalog for path ${id}`);
  }

  return [...standalonePaths, ...catalogPaths.values()];
}

function validatePrerequisites(prerequisites, guides) {
  for (const [lesson, required] of Object.entries(prerequisites)) {
    if (!Object.hasOwn(guides, lesson))
      throw new Error(`Unknown lesson for prerequisites: ${lesson}`);
    const seen = new Set();
    for (const reference of required) {
      if (reference === lesson || seen.has(reference) || !Object.hasOwn(guides, reference)) {
        throw new Error(`Invalid prerequisite ${reference} for lesson ${lesson}`);
      }
      seen.add(reference);
    }
  }
}

function isDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

async function readJson(filePath) {
  return JSON.parse(await readFile(filePath, 'utf8'));
}

export async function buildLibrary(contentRoot) {
  const configuration = await readJson(path.join(contentRoot, 'library.json'));
  const categories = [];
  const guides = {};

  for (const category of configuration.categories) {
    const catalogs = [];
    for (const catalogId of category.catalogs) {
      assertPublicId(catalogId);
      const catalogRoot = path.join(contentRoot, catalogId);
      const catalog = await readJson(path.join(catalogRoot, 'catalog.json'));
      const publishedGuides = [];

      for (const sourceGuide of catalog.guides) {
        if (sourceGuide.status !== 'published') continue;
        const markdown = {};
        for (const language of languages) {
          const filePath = path.join(catalogRoot, `${sourceGuide.id}.${language}.md`);
          try {
            markdown[language] = await readFile(filePath, 'utf8');
          } catch (error) {
            if (error.code === 'ENOENT') {
              throw new Error(
                `Published guide ${catalogId}/${sourceGuide.id} is missing ${language} translation`,
              );
            }
            throw error;
          }
        }

        const publishedAt = sourceGuide.publishedAt;
        if (!isDate(publishedAt))
          throw new Error(
            `Published guide ${catalogId}/${sourceGuide.id} is missing a valid publishedAt`,
          );
        if (!validDifficulties.has(sourceGuide.difficulty)) {
          throw new Error(`Published guide ${catalogId}/${sourceGuide.id} has invalid difficulty`);
        }
        if (!Array.isArray(sourceGuide.tags))
          throw new Error(`Published guide ${catalogId}/${sourceGuide.id} is missing tags`);
        for (const language of languages) {
          const localized = sourceGuide[language];
          if (!localized?.title || !localized?.description) {
            throw new Error(
              `Published guide ${catalogId}/${sourceGuide.id} is missing ${language} title or description`,
            );
          }
          if (!markdown[language].trim())
            throw new Error(
              `Published guide ${catalogId}/${sourceGuide.id} has empty ${language} content`,
            );
        }

        publishedGuides.push({
          id: sourceGuide.id,
          title: Object.fromEntries(
            languages.map((language) => [language, sourceGuide[language].title]),
          ),
          description: Object.fromEntries(
            languages.map((language) => [language, sourceGuide[language].description]),
          ),
          tags: sourceGuide.tags,
          difficulty: sourceGuide.difficulty,
          publishedAt,
          ...(sourceGuide.updatedAt ? { updatedAt: sourceGuide.updatedAt } : {}),
        });
        guides[`${catalogId}/${sourceGuide.id}`] = Object.fromEntries(
          languages.map((language) => [language, markdown[language]]),
        );
      }

      if (publishedGuides.length > 0) {
        catalogs.push({
          id: catalogId,
          title: catalog.title,
          description: catalog.description,
          guides: publishedGuides,
        });
      }
    }
    if (catalogs.length > 0) categories.push({ id: category.id, title: category.title, catalogs });
  }

  const learningPaths = buildLearningPaths(configuration, categories, guides);
  const prerequisites = configuration.prerequisites ?? {};
  validatePrerequisites(prerequisites, guides);
  return { library: { categories, learningPaths, prerequisites }, guides };
}

export async function writeGeneratedContent({ contentRoot, projectRoot }) {
  const { library, guides } = await buildLibrary(contentRoot);
  const generatedRoot = path.join(projectRoot, 'src', 'generated');
  await rm(generatedRoot, { recursive: true, force: true });
  await mkdir(generatedRoot, { recursive: true });
  await writeFile(
    path.join(generatedRoot, 'library.json'),
    `${JSON.stringify(library, null, 2)}\n`,
  );

  for (const [guidePath, translations] of Object.entries(guides)) {
    for (const language of languages) {
      const filePath = path.join(generatedRoot, 'guides', language, `${guidePath}.md`);
      await mkdir(path.dirname(filePath), { recursive: true });
      await writeFile(filePath, translations[language]);
    }
  }
  return { library, guides };
}

const scriptPath = fileURLToPath(import.meta.url);
if (process.argv[1] && path.resolve(process.argv[1]) === scriptPath) {
  const projectRoot = path.resolve(path.dirname(scriptPath), '..');
  const { library, guides } = await writeGeneratedContent({
    contentRoot: path.join(projectRoot, 'content'),
    projectRoot,
  });
  const catalogCount = library.categories.reduce(
    (count, category) => count + category.catalogs.length,
    0,
  );
  console.log(
    `Prepared ${Object.keys(guides).length} public guides in ${catalogCount} public catalogs.`,
  );
}
