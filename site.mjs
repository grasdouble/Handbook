export const origin = 'https://handbook.grasdouble.fr';
const languages = ['fr', 'en'];

/** @param {'fr' | 'en'} language */
export function languageSegment(language) {
  return language === 'en' ? 'en' : undefined;
}

/** @param {'fr' | 'en'} language */
export function localizedBase(language) {
  const segment = languageSegment(language);
  return segment ? `/${segment}/` : '/';
}

export function publicPaths(library) {
  return languages.flatMap((language) => {
    const base = localizedBase(language);
    return [
      base,
      `${base}guides/`,
      ...library.categories.flatMap(({ catalogs }) =>
        catalogs.flatMap(({ id, guides }) => guides.map((guide) => `${base}${id}/${guide.id}/`)),
      ),
      ...library.learningPaths.map(({ id }) => `${base}${id}/`),
    ];
  });
}

export function contextualLessonPaths(library) {
  return languages.flatMap((language) => {
    const base = localizedBase(language);
    return library.learningPaths.flatMap(({ id, lessons }) =>
      lessons.map((lesson) => `${base}learn/${id}/${lesson}/`),
    );
  });
}
