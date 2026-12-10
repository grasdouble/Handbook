import { difficulties, filterGuides, type Filters } from '../filters';
import type { Category, Language } from '../library';
import { CatalogHero } from './CatalogHero';
import { GuideCard, guideDifficultyLabels } from './GuideCard';
import { HandbookIcon } from './HandbookIcon';
import '../catalog-library.css';
import '../guides-index.css';

export interface GuidesIndexProps {
  language: Language;
  categories: Category[];
  filters: Filters;
  onFiltersChange: (filters: Filters) => void;
}

export function GuidesIndex({ language, categories, filters, onFiltersChange }: GuidesIndexProps) {
  const results = filterGuides(categories, filters);
  const strings =
    language === 'fr'
      ? {
          title: 'Toutes les leçons',
          description:
            'Retrouvez une leçon sur l’IA, l’architecture logicielle ou les outils de développement.',
          filters: 'Filtres',
          matches: 'Leçons trouvées',
          result: 'résultat',
          topics: 'Thèmes',
          difficulty: 'Niveau',
          results: 'résultats',
          clear: 'Effacer les filtres',
          empty: 'Aucune leçon ne correspond à ces filtres.',
        }
      : {
          title: 'All lessons',
          description: 'Find a lesson on AI, software architecture, or developer tools.',
          filters: 'Filters',
          matches: 'Matching lessons',
          result: 'result',
          topics: 'Topics',
          difficulty: 'Difficulty',
          results: 'results',
          clear: 'Clear filters',
          empty: 'No lessons match these filters.',
        };

  const changeTopic = (topic: string, checked: boolean) => {
    const topics = checked
      ? [...filters.topics, topic]
      : filters.topics.filter((item) => item !== topic);
    onFiltersChange({ ...filters, topics });
  };
  const changeDifficulty = (difficulty: (typeof difficulties)[number], checked: boolean) => {
    const selected = checked
      ? [...filters.difficulty, difficulty]
      : filters.difficulty.filter((item) => item !== difficulty);
    onFiltersChange({ ...filters, difficulty: selected });
  };

  return (
    <div className="catalog-library guide-index">
      <CatalogHero
        label="GrasDouble Handbook"
        title={strings.title}
        description={strings.description}
      />
      <div className="guides-layout">
        <aside className="guide-filters" aria-labelledby="guide-filters-title">
          <h2 className="guide-results-title" id="guide-filters-title">
            <HandbookIcon name="filter" />
            {strings.filters}
          </h2>
          <fieldset className="filter-group">
            <legend>{strings.difficulty}</legend>
            {difficulties.map((difficulty) => (
              <label className="filter-option" key={difficulty}>
                <input
                  type="checkbox"
                  checked={filters.difficulty.includes(difficulty)}
                  onChange={(event) => changeDifficulty(difficulty, event.currentTarget.checked)}
                />
                <span>{guideDifficultyLabels[language][difficulty]}</span>
              </label>
            ))}
          </fieldset>
          {categories.length > 0 && (
            <details className="filter-topics">
              <summary>
                {strings.topics}
                {filters.topics.length > 0 && ` (${filters.topics.length})`}
              </summary>
              <fieldset className="filter-group" aria-label={strings.topics}>
                {categories.map(({ id, title }) => (
                  <label className="filter-option" key={id}>
                    <input
                      type="checkbox"
                      checked={filters.topics.includes(id)}
                      onChange={(event) => changeTopic(id, event.currentTarget.checked)}
                    />
                    <span>{title[language]}</span>
                  </label>
                ))}
              </fieldset>
            </details>
          )}
          {(filters.topics.length > 0 || filters.difficulty.length > 0) && (
            <button
              className="guide-filter-reset"
              type="button"
              onClick={() => onFiltersChange({ topics: [], difficulty: [] })}
            >
              {strings.clear}
            </button>
          )}
        </aside>
        <section className="guide-results" aria-label={strings.title}>
          <header className="guide-results-header">
            <h2 className="guide-results-title">
              <HandbookIcon name="book" />
              {strings.matches}
            </h2>
            <p className="result-count" role="status">
              {results.length} {results.length === 1 ? strings.result : strings.results}
            </p>
          </header>
          {results.length === 0 ? (
            <p className="empty-state">{strings.empty}</p>
          ) : (
            <div className="guide-card-grid">
              {results.map(({ category, catalog, guide }) => (
                <GuideCard
                  key={`${catalog.id}/${guide.id}`}
                  guide={guide}
                  catalogId={catalog.id}
                  language={language}
                  context={
                    <>
                      <HandbookIcon name="book" />
                      {category.title[language]}
                    </>
                  }
                />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
