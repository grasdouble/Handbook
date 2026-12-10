import { memo, useEffect, useId, useMemo, useState } from 'react';
import { Link } from '@tanstack/react-router';
import ReactMarkdown, { type Components } from 'react-markdown';
import { unified, type Plugin } from 'unified';
import type { Heading, Parent, Root } from 'mdast';
import remarkParse from 'remark-parse';
import remarkGfm from 'remark-gfm';
import { languageSegment } from '../../site.mjs';
import {
  categories,
  pathsForLesson,
  prerequisitesForLesson,
  requireLesson,
  type Guide,
  type Language,
  type LearningPath,
} from '../library';
import { HandbookIcon } from './HandbookIcon';
import { LessonLink } from './LessonLink';

export interface GuidePageProps {
  language: Language;
  catalogId: string;
  guide: Guide;
  markdown: string;
  learningPath?: LearningPath;
  position?: number;
}

interface HeadingItem {
  id: string;
  text: string;
  level: number;
}

function plainText(node: unknown): string {
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(plainText).join('');
  if (node && typeof node === 'object' && 'props' in node) {
    const props = node.props;
    if (props && typeof props === 'object' && 'children' in props) return plainText(props.children);
  }
  return '';
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^\p{L}\p{N}_\-\s]/gu, '')
    .replace(/\s+/g, '-');
}

function headingText(nodes: Heading['children']): string {
  return nodes
    .map((node) => {
      if ('value' in node && typeof node.value === 'string') return node.value;
      if ('alt' in node && typeof node.alt === 'string') return node.alt;
      if ('children' in node) return headingText(node.children);
      return '';
    })
    .join('');
}

function applyHeadingMetadata(tree: Root): HeadingItem[] {
  const nodes: Heading[] = [];
  const collect = (parent: Parent) => {
    for (const child of parent.children) {
      if (child.type === 'heading') nodes.push(child);
      if ('children' in child) collect(child);
    }
  };
  collect(tree);

  const used = new Set<string>();
  const baseline = nodes[0]?.depth ?? 1;
  let previousLevel = 1;
  return nodes.map((node) => {
    const text = headingText(node.children);
    const base = slugify(text) || 'section';
    let id = base;
    for (let suffix = 1; used.has(id); suffix++) id = `${base}-${suffix}`;
    used.add(id);
    const level = Math.max(2, Math.min(6, node.depth - baseline + 2, previousLevel + 1));
    previousLevel = level;
    node.data = {
      ...node.data,
      hName: `h${level}`,
      hProperties: { ...node.data?.hProperties, id },
    };
    return { id, text, level };
  });
}

const formatGuideMarkdown: Plugin<[], Root> = () => (tree) => {
  applyHeadingMetadata(tree);
  for (let index = 1; index < tree.children.length; index++) {
    const marker = tree.children[index - 1];
    const list = tree.children[index];
    if (
      marker.type === 'html' &&
      marker.value.trim() === '<!-- guide-steps -->' &&
      list.type === 'list' &&
      list.ordered
    ) {
      list.data = { ...list.data, hProperties: { className: ['guide-steps'] } };
      tree.children.splice(index - 1, 1);
      index--;
    }
  }
};

const markdownParser = unified().use(remarkParse).use(remarkGfm);

function readGuide(markdown: string) {
  return {
    headings: applyHeadingMetadata(markdownParser.parse(markdown)),
    minutes: Math.max(1, Math.ceil(markdown.trim().split(/\s+/u).length / 180)),
  };
}

function MermaidDiagram({ source, label }: { source: string; label: string }) {
  const id = useId().replace(/:/g, '');
  const [svg, setSvg] = useState('');
  const [error, setError] = useState(false);

  useEffect(() => {
    let active = true;
    void import('mermaid')
      .then(async ({ default: mermaid }) => {
        mermaid.initialize({ startOnLoad: false, securityLevel: 'strict', theme: 'default' });
        const rendered = await mermaid.render(`mermaid-${id}`, source);
        if (active) setSvg(rendered.svg);
      })
      .catch(() => {
        if (active) setError(true);
      });
    return () => {
      active = false;
    };
  }, [id, source]);

  if (!svg || error)
    return (
      <pre className="mermaid-fallback">
        <code>{source}</code>
      </pre>
    );
  return (
    <div
      className="mermaid-diagram"
      role="img"
      aria-label={label}
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}

const GuideArticle = memo(function GuideArticle({
  markdown,
  diagramLabel,
}: {
  markdown: string;
  diagramLabel: string;
}) {
  const components: Components = {
    pre: ({ children }) => {
      if (children && typeof children === 'object' && 'props' in children) {
        const props = children.props;
        if (
          props &&
          typeof props === 'object' &&
          'className' in props &&
          props.className === 'language-mermaid' &&
          'children' in props
        ) {
          return <MermaidDiagram source={plainText(props.children)} label={diagramLabel} />;
        }
      }
      return <pre>{children}</pre>;
    },
    a: ({ href, children }) => (
      <a href={href} {...(href?.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}>
        {children}
      </a>
    ),
  };
  return (
    <article className="markdown-content">
      <ReactMarkdown remarkPlugins={[remarkGfm, formatGuideMarkdown]} components={components}>
        {markdown}
      </ReactMarkdown>
    </article>
  );
});

const guideLabels = {
  fr: {
    home: 'Accueil',
    breadcrumb: 'Fil d’Ariane',
    contents: 'Dans cette page',
    previous: 'Leçon précédente',
    next: 'Leçon suivante',
    pagination: 'Navigation entre les leçons',
    diagram: 'Diagramme',
    paths: 'Parcours qui incluent cette leçon',
    prerequisites: 'Prérequis conseillés',
    position: (step: number, total: number) => `Leçon ${step} sur ${total}`,
    reading: 'min de lecture',
    difficulty: { beginner: 'Fondamentaux', intermediate: 'Intermédiaire', advanced: 'Avancé' },
  },
  en: {
    home: 'Home',
    breadcrumb: 'Breadcrumb',
    contents: 'On this page',
    previous: 'Previous lesson',
    next: 'Next lesson',
    pagination: 'Lesson navigation',
    diagram: 'Diagram',
    paths: 'Learning paths that include this lesson',
    prerequisites: 'Suggested prerequisites',
    position: (step: number, total: number) => `Lesson ${step} of ${total}`,
    reading: 'min read',
    difficulty: { beginner: 'Fundamentals', intermediate: 'Intermediate', advanced: 'Advanced' },
  },
};

export function GuidePage({
  language,
  catalogId,
  guide,
  markdown,
  learningPath,
  position = 0,
}: GuidePageProps) {
  const strings = guideLabels[language];
  const { headings, minutes } = useMemo(() => readGuide(markdown), [markdown]);
  const [currentHeading, setCurrentHeading] = useState<string>();
  const activeHeading = headings.some(({ id }) => id === currentHeading)
    ? currentHeading
    : headings[0]?.id;
  const reference = `${catalogId}/${guide.id}`;
  const category = learningPath
    ? categories.find(({ id }) => id === learningPath.topicId)
    : categories.find(({ catalogs }) => catalogs.some(({ id }) => id === catalogId));
  const prerequisites = prerequisitesForLesson(reference);
  const previous = learningPath?.lessons[position - 1];
  const next = learningPath?.lessons[position + 1];
  const otherPaths = learningPath ? [] : pathsForLesson(reference);

  useEffect(() => {
    const items = headings.flatMap(({ id }) => {
      const element = document.getElementById(id);
      return element ? [element] : [];
    });
    if (items.length === 0) return;
    let frame = 0;
    function update() {
      frame = 0;
      const readingLine = window.innerHeight * 0.28;
      let current = items[0];
      for (const item of items) {
        if (item.getBoundingClientRect().top > readingLine) break;
        current = item;
      }
      setCurrentHeading(current.id);
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    schedule();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [headings]);

  const contents = (
    <ol>
      {headings.map(({ id, text, level }) => (
        <li key={id} className={level > 2 ? 'toc-nested' : undefined}>
          <a href={`#${id}`} aria-current={id === activeHeading ? 'location' : undefined}>
            {text}
          </a>
        </li>
      ))}
    </ol>
  );
  const lang = languageSegment(language);
  return (
    <div className="guide-reading-layout">
      <div className="guide-main">
        <nav className="guide-breadcrumb" aria-label={strings.breadcrumb}>
          <Link to="/{-$lang}/" params={{ lang }} aria-label={strings.home}>
            <HandbookIcon name="home" />
          </Link>
          {category && (
            <>
              <HandbookIcon name="chevron" />
              <Link to="/{-$lang}/" params={{ lang }} hash={`category-${category.id}`}>
                {category.title[language]}
              </Link>
            </>
          )}
          {learningPath && (
            <>
              <HandbookIcon name="chevron" />
              <Link to="/{-$lang}/$catalogId/" params={{ lang, catalogId: learningPath.id }}>
                {learningPath.title[language]}
              </Link>
            </>
          )}
          <HandbookIcon name="chevron" />
          <span aria-current="page">{guide.title[language]}</span>
        </nav>
        <header className="guide-heading">
          <span className="guide-difficulty">{strings.difficulty[guide.difficulty]}</span>
          {learningPath && (
            <span className="lesson-position">
              {strings.position(position + 1, learningPath.lessons.length)}
            </span>
          )}
          <h1>{guide.title[language]}</h1>
          <p>{guide.description[language]}</p>
          <div className="guide-meta">
            <span>
              <HandbookIcon name="clock" />~ {minutes} {strings.reading}
            </span>
          </div>
        </header>
        {prerequisites.length > 0 && (
          <section
            className="guide-panel lesson-prerequisites"
            aria-labelledby="lesson-prerequisites-heading"
          >
            <h2 id="lesson-prerequisites-heading">{strings.prerequisites}</h2>
            <ul>
              {prerequisites.map((lesson) => {
                const target = `${lesson.catalogId}/${lesson.guide.id}`;
                return (
                  <li key={target}>
                    <LessonLink
                      lesson={lesson}
                      language={language}
                      pathId={learningPath?.lessons.includes(target) ? learningPath.id : undefined}
                    />
                  </li>
                );
              })}
            </ul>
          </section>
        )}
        {headings.length > 0 && (
          <details className="guide-toc guide-toc-mobile">
            <summary>{strings.contents}</summary>
            <nav aria-label={strings.contents}>{contents}</nav>
          </details>
        )}
        <GuideArticle markdown={markdown} diagramLabel={strings.diagram} />
        {learningPath && (previous || next) && (
          <nav className="guide-pagination" aria-label={strings.pagination}>
            {previous && (
              <LessonNeighbor
                reference={previous}
                language={language}
                pathId={learningPath.id}
                label={strings.previous}
              />
            )}
            {next && (
              <LessonNeighbor
                reference={next}
                language={language}
                pathId={learningPath.id}
                label={strings.next}
                next
              />
            )}
          </nav>
        )}
        {otherPaths.length > 0 && (
          <section className="guide-panel lesson-paths" aria-labelledby="lesson-paths-heading">
            <h2 id="lesson-paths-heading">{strings.paths}</h2>
            <ul>
              {otherPaths.map((path) => (
                <li key={path.id}>
                  <LessonLink lesson={{ catalogId, guide }} language={language} pathId={path.id}>
                    {path.title[language]}
                  </LessonLink>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
      {headings.length > 0 && (
        <aside className="guide-outline">
          <nav className="guide-toc" aria-label={strings.contents}>
            <h2>{strings.contents}</h2>
            {contents}
          </nav>
        </aside>
      )}
    </div>
  );
}

function LessonNeighbor({
  reference,
  language,
  pathId,
  label,
  next,
}: {
  reference: string;
  language: Language;
  pathId: string;
  label: string;
  next?: boolean;
}) {
  const lesson = requireLesson(reference);
  return (
    <LessonLink
      lesson={lesson}
      language={language}
      pathId={pathId}
      className={next ? 'guide-pagination-link next' : 'guide-pagination-link'}
    >
      <span>{label}</span>
      <strong>{lesson.guide.title[language]}</strong>
    </LessonLink>
  );
}
