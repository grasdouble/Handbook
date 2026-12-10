import { createFileRoute, notFound } from '@tanstack/react-router';
import { GuidePage } from '../components';
import { loadGuide, requireLearningPath } from '../library';
import { pageHead } from '../locale';

export const Route = createFileRoute('/{-$lang}/learn/$pathId/$catalogId/$guideId')({
  loader: async ({ params: { pathId, catalogId, guideId }, context: { language } }) => {
    const learningPath = requireLearningPath(pathId);
    const position = learningPath.lessons.indexOf(`${catalogId}/${guideId}`);
    if (position < 0) throw notFound();
    return { ...(await loadGuide(language, catalogId, guideId)), learningPath, position };
  },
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
  component: ContextualLesson,
});

function ContextualLesson() {
  const { language } = Route.useRouteContext();
  const { catalogId, guide, markdown, learningPath, position } = Route.useLoaderData();
  return (
    <GuidePage
      language={language}
      catalogId={catalogId}
      guide={guide}
      markdown={markdown}
      learningPath={learningPath}
      position={position}
    />
  );
}
