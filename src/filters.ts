import type { Category, Difficulty } from './library';

export const difficulties = ['beginner', 'intermediate', 'advanced'] as const;

export type Filters = {
  topics: string[];
  difficulty: Difficulty[];
};

function stringValues(value: unknown): string[] {
  if (typeof value === 'string') return [value];
  return Array.isArray(value)
    ? [...new Set(value.filter((item): item is string => typeof item === 'string'))]
    : [];
}

export function normalizeFilters(search: Record<string, unknown>): Filters {
  return {
    topics: stringValues(search.topics),
    difficulty: stringValues(search.difficulty).filter((item): item is Difficulty =>
      difficulties.some((level) => level === item),
    ),
  };
}

export function filterGuides(categories: readonly Category[], filters: Filters) {
  return categories.flatMap((category) => {
    if (filters.topics.length > 0 && !filters.topics.includes(category.id)) return [];
    return category.catalogs.flatMap((catalog) =>
      catalog.guides
        .filter(
          (guide) =>
            filters.difficulty.length === 0 || filters.difficulty.includes(guide.difficulty),
        )
        .map((guide) => ({ category, catalog, guide })),
    );
  });
}
