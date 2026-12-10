import { createFileRoute } from '@tanstack/react-router';
import { CatalogPage } from '../components';
import { requireLearningPath } from '../library';
import { pageHead } from '../locale';

export const Route = createFileRoute('/{-$lang}/$catalogId')({
  params: { parse: ({ catalogId }) => (catalogId === 'en' ? false : { catalogId }) },
  loader: ({ params }) => requireLearningPath(params.catalogId),
  head: ({
    loaderData: learningPath,
    match: {
      context: { language },
    },
  }) =>
    learningPath
      ? pageHead(
          language,
          learningPath.id + '/',
          learningPath.title[language],
          learningPath.description[language],
        )
      : {},
  component: LearningPathRoute,
});

function LearningPathRoute() {
  const { language } = Route.useRouteContext();
  return <CatalogPage language={language} learningPath={Route.useLoaderData()} />;
}
