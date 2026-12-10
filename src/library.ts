import { notFound } from '@tanstack/react-router';
import publishedLibrary from './generated/library.json';

export type Language = 'fr' | 'en';
export type Difficulty = 'beginner' | 'intermediate' | 'advanced';
type LocalizedText = Record<Language, string>;

export type Guide = {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  tags: string[];
  difficulty: Difficulty;
  publishedAt: string;
  updatedAt?: string;
};

export type Catalog = {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  guides: Guide[];
};

export type Category = {
  id: string;
  title: LocalizedText;
  catalogs: Catalog[];
};

export type LearningPath = {
  id: string;
  topicId: string;
  title: LocalizedText;
  description: LocalizedText;
  lessons: string[];
  featured?: boolean;
};

export type Lesson = { catalogId: string; guide: Guide };

export const categories = publishedLibrary.categories as Category[];
export const learningPaths = publishedLibrary.learningPaths as LearningPath[];
const pathsById = new Map(learningPaths.map((learningPath) => [learningPath.id, learningPath]));
const lessonsByReference = new Map<string, Lesson>(
  categories.flatMap(({ catalogs }) =>
    catalogs.flatMap(({ id: catalogId, guides }) =>
      guides.map((guide) => [`${catalogId}/${guide.id}`, { catalogId, guide }] as const),
    ),
  ),
);
const prerequisites: Readonly<Record<string, string[]>> = publishedLibrary.prerequisites;

export function requireLearningPath(id: string) {
  const learningPath = pathsById.get(id);
  if (!learningPath) throw notFound();
  return learningPath;
}

export function requireLesson(reference: string): Lesson {
  const lesson = lessonsByReference.get(reference);
  if (!lesson) throw notFound();
  return lesson;
}

export function pathsForLesson(reference: string) {
  return learningPaths.filter(({ lessons }) => lessons.includes(reference));
}

export function prerequisitesForLesson(reference: string) {
  return Object.hasOwn(prerequisites, reference) ? prerequisites[reference].map(requireLesson) : [];
}
const markdown = import.meta.glob<string>('./generated/guides/**/*.md', {
  query: '?raw',
  import: 'default',
});

export async function loadGuide(language: Language, catalogId: string, guideId: string) {
  const lesson = requireLesson(`${catalogId}/${guideId}`);
  const loadMarkdown =
    markdown['./generated/guides/' + language + '/' + catalogId + '/' + guideId + '.md'];
  if (!loadMarkdown) throw notFound();
  return { ...lesson, markdown: await loadMarkdown() };
}
