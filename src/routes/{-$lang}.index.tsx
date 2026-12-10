import { createFileRoute } from '@tanstack/react-router';
import { CatalogIndex } from '../components';
import { pageHead } from '../locale';

const copy = {
  fr: {
    title: 'Manuel technique',
    description: 'Des parcours et leçons sur l’IA, l’architecture et les outils de développement.',
  },
  en: {
    title: 'Technical handbook',
    description: 'Learning paths and lessons on AI, architecture, and developer tools.',
  },
};

export const Route = createFileRoute('/{-$lang}/')({
  head: ({
    match: {
      context: { language },
    },
  }) => pageHead(language, '', copy[language].title, copy[language].description),
  component: HomeRoute,
});

function HomeRoute() {
  const { language } = Route.useRouteContext();
  return <CatalogIndex language={language} />;
}
