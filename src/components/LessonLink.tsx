import type { ReactNode } from 'react';
import { Link } from '@tanstack/react-router';
import { languageSegment } from '../../site.mjs';
import type { Language, Lesson } from '../library';

export function LessonLink({
  lesson: { catalogId, guide },
  language,
  pathId,
  className,
  children = guide.title[language],
}: {
  lesson: Lesson;
  language: Language;
  pathId?: string;
  className?: string;
  children?: ReactNode;
}) {
  const params = { lang: languageSegment(language), catalogId, guideId: guide.id };
  return pathId ? (
    <Link
      to="/{-$lang}/learn/$pathId/$catalogId/$guideId/"
      params={{ ...params, pathId }}
      className={className}
    >
      {children}
    </Link>
  ) : (
    <Link to="/{-$lang}/$catalogId/$guideId/" params={params} className={className}>
      {children}
    </Link>
  );
}
