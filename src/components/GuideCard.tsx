import type { ReactNode } from 'react';
import type { Difficulty, Guide, Language } from '../library';
import { LessonLink } from './LessonLink';

export const guideDifficultyLabels: Record<Language, Record<Difficulty, string>> = {
  fr: { beginner: 'Débutant', intermediate: 'Intermédiaire', advanced: 'Avancé' },
  en: { beginner: 'Beginner', intermediate: 'Intermediate', advanced: 'Advanced' },
};

export function GuideCard({
  guide,
  catalogId,
  language,
  context,
  pathId,
}: {
  guide: Guide;
  catalogId: string;
  language: Language;
  context: ReactNode;
  pathId?: string;
}) {
  return (
    <LessonLink
      lesson={{ catalogId, guide }}
      language={language}
      pathId={pathId}
      className="catalog-feature-card guide-card"
    >
      <div className="guide-card-context">{context}</div>
      <h3>{guide.title[language]}</h3>
      <p>{guide.description[language]}</p>
      <div className="guide-card-meta">
        <span className="guide-card-level">
          {guideDifficultyLabels[language][guide.difficulty]}
        </span>
        {guide.tags.map((tag) => (
          <span key={tag}>{tag}</span>
        ))}
      </div>
    </LessonLink>
  );
}
