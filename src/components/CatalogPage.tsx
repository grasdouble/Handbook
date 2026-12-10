import { Link } from '@tanstack/react-router';
import { languageSegment } from '../../site.mjs';
import { requireLesson, type LearningPath, type Language } from '../library';
import { getCatalogArtwork } from './catalog-artwork';
import { CatalogHero } from './CatalogHero';
import { GuideCard } from './GuideCard';
import { HandbookIcon } from './HandbookIcon';
import { LessonLink } from './LessonLink';
import '../catalog-library.css';

export function CatalogPage({
  language,
  learningPath,
}: {
  language: Language;
  learningPath: LearningPath;
}) {
  const strings =
    language === 'fr'
      ? {
          label: 'Parcours',
          back: 'Tous les parcours',
          lessons: 'Leçons du parcours',
          start: 'Commencer le parcours',
        }
      : {
          label: 'Learning path',
          back: 'All learning paths',
          lessons: 'Lessons in this path',
          start: 'Start learning path',
        };
  const { id, title, description, lessons } = learningPath;
  const lang = languageSegment(language);

  return (
    <div className="catalog-library catalog-detail">
      <CatalogHero
        label={strings.label}
        title={title[language]}
        description={description[language]}
        artwork={getCatalogArtwork(id)}
      >
        <LessonLink
          lesson={requireLesson(lessons[0])}
          language={language}
          pathId={id}
          className="catalog-explore"
        >
          <HandbookIcon name="book" />
          {strings.start}
        </LessonLink>
        <Link className="catalog-back" to="/{-$lang}/" params={{ lang }} hash="catalogs">
          <HandbookIcon name="arrow" />
          {strings.back}
        </Link>
      </CatalogHero>
      <section className="catalog-detail-guides" aria-labelledby="path-lessons-title">
        <h2 className="guide-results-title" id="path-lessons-title">
          {strings.lessons}
        </h2>
        <ol className="catalog-detail-list path-lesson-list">
          {lessons.map((reference, index) => {
            const { catalogId, guide } = requireLesson(reference);
            return (
              <li key={reference}>
                <GuideCard
                  guide={guide}
                  catalogId={catalogId}
                  language={language}
                  pathId={id}
                  context={`${language === 'fr' ? 'Leçon' : 'Lesson'} ${index + 1}`}
                />
              </li>
            );
          })}
        </ol>
      </section>
    </div>
  );
}
