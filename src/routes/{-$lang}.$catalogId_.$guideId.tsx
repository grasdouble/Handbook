import { createFileRoute } from '@tanstack/react-router';
import { GuidePage } from '../components';
import { loadGuide } from '../library';
import { pageHead } from '../locale';

export const Route = createFileRoute('/{-$lang}/$catalogId_/$guideId')({
  params: {
    parse: ({ catalogId, guideId }) => (catalogId === 'en' ? false : { catalogId, guideId }),
  },
  loader: ({ params, context: { language } }) =>
    loadGuide(language, params.catalogId, params.guideId),
  head: ({
    loaderData: data,
    match: {
      context: { language },
    },
  }) =>
    data
      ? pageHead(
          language,
          `${data.catalogId}/${data.guide.id}/`,
          data.guide.title[language],
          data.guide.description[language],
        )
      : {},
  component: GuideRoute,
});

function GuideRoute() {
  const { language } = Route.useRouteContext();
  const { catalogId, guide, markdown } = Route.useLoaderData();
  return <GuidePage language={language} catalogId={catalogId} guide={guide} markdown={markdown} />;
}
