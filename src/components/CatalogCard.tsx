import { Link } from '@tanstack/react-router';
import { languageSegment } from '../../site.mjs';
import type { LearningPath, Language } from '../library';
import { getCatalogArtwork } from './catalog-artwork';
import { HandbookIcon } from './HandbookIcon';

export function CatalogCard({
  learningPath,
  language,
}: {
  learningPath: LearningPath;
  language: Language;
}) {
  const { id, title, description, lessons, featured } = learningPath;
  const artwork = getCatalogArtwork(id);
  const lessonLabel =
    language === 'fr'
      ? lessons.length === 1
        ? 'leçon'
        : 'leçons'
      : lessons.length === 1
        ? 'lesson'
        : 'lessons';
  return (
    <Link
      to="/{-$lang}/$catalogId/"
      params={{ lang: languageSegment(language), catalogId: id }}
      className="catalog-feature-card"
    >
      {artwork && (
        <img
          className="catalog-feature-art"
          src={artwork.src}
          width={artwork.width}
          height={artwork.height}
          alt=""
        />
      )}
      <div className="catalog-feature-copy">
        {featured && (
          <span className="featured-path-label">
            {language === 'fr' ? 'Par où commencer' : 'Start here'}
          </span>
        )}
        <h3>{title[language]}</h3>
        <p>{description[language]}</p>
        <span className="catalog-guide-count">
          <HandbookIcon name="book" />
          {lessons.length} {lessonLabel}
        </span>
      </div>
    </Link>
  );
}
