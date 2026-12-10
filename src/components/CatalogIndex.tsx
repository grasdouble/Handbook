import { Link } from '@tanstack/react-router';
import { languageSegment } from '../../site.mjs';
import { categories, learningPaths, type Language } from '../library';
import { CatalogCard } from './CatalogCard';
import { CatalogHero } from './CatalogHero';
import { HandbookIcon } from './HandbookIcon';
import '../catalog-library.css';

const copy = {
  fr: {
    label: 'Manuel technique',
    title: 'Comprendre. Concevoir. Construire.',
    description:
      'Apprenez l’IA, l’architecture et les outils de développement, une leçon à la fois.',
    explore: 'Explorer les parcours',
    lessons: 'Toutes les leçons',
  },
  en: {
    label: 'Technical handbook',
    title: 'Understand. Design. Build.',
    description: 'Learn AI, architecture, and developer tools one lesson at a time.',
    explore: 'Explore learning paths',
    lessons: 'All lessons',
  },
};

export function CatalogIndex({ language }: { language: Language }) {
  const strings = copy[language];
  return (
    <div className="catalog-library">
      <CatalogHero
        label={`GrasDouble · ${strings.label}`}
        title={strings.title}
        description={strings.description}
      >
        <a className="catalog-explore" href="#catalogs">
          <HandbookIcon name="book" />
          {strings.explore}
        </a>
        <Link
          className="catalog-back"
          to="/{-$lang}/guides/"
          params={{ lang: languageSegment(language) }}
          search={{ topics: [], difficulty: [] }}
        >
          {strings.lessons}
        </Link>
      </CatalogHero>
      <div className="catalog-sections" id="catalogs">
        {categories.map(({ id, title }) => {
          const paths = learningPaths.filter(({ topicId }) => topicId === id);
          return (
            <section
              key={id}
              id={`category-${id}`}
              className={
                paths.length > 1 ? 'catalog-section catalog-section-wide' : 'catalog-section'
              }
              aria-labelledby={`topic-${id}-title`}
            >
              <header className="catalog-section-header">
                <HandbookIcon
                  name={id === 'ia-llm' ? 'robot' : id === 'tooling' ? 'wrench' : 'layers'}
                />
                <div className="catalog-section-copy">
                  <h2 id={`topic-${id}-title`}>{title[language]}</h2>
                </div>
              </header>
              <div className="catalog-grid">
                {paths.map((learningPath) => (
                  <CatalogCard
                    key={learningPath.id}
                    learningPath={learningPath}
                    language={language}
                  />
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
