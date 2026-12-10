import { createFileRoute, stripSearchParams } from '@tanstack/react-router';
import { GuidesIndex } from '../components';
import { normalizeFilters } from '../filters';
import { categories } from '../library';
import { pageHead } from '../locale';

export const Route = createFileRoute('/{-$lang}/guides')({
  validateSearch: normalizeFilters,
  search: { middlewares: [stripSearchParams({ topics: [], difficulty: [] })] },
  head: ({
    match: {
      context: { language },
    },
  }) =>
    pageHead(
      language,
      'guides/',
      language === 'fr' ? 'Toutes les leçons' : 'All lessons',
      language === 'fr' ? 'L’index des leçons du Handbook.' : 'The Handbook lesson index.',
    ),
  component: GuidesIndexRoute,
});

function GuidesIndexRoute() {
  const { language } = Route.useRouteContext();
  const filters = Route.useSearch();
  const navigate = Route.useNavigate();
  return (
    <GuidesIndex
      language={language}
      categories={categories}
      filters={filters}
      onFiltersChange={(search) => void navigate({ search, replace: true, resetScroll: false })}
    />
  );
}
