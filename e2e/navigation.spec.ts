import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

const path = '/prompting-fundamentals/what-is-a-prompt/';
const titleEn = 'What is a prompt?';
const titleFr = "Qu'est-ce qu'un prompt ?";
const introPathId = 'ai-llm-introduction';
const introLessons = [
  { catalogId: 'llm-fundamentals', guideId: 'what-is-artificial-intelligence' },
  { catalogId: 'llm-fundamentals', guideId: 'ai-machine-learning-and-deep-learning' },
  { catalogId: 'llm-fundamentals', guideId: 'what-is-an-llm' },
  { catalogId: 'llm-fundamentals', guideId: 'tokens' },
  { catalogId: 'llm-fundamentals', guideId: 'context-window' },
  { catalogId: 'llm-evaluation-limits', guideId: 'llm-limitations' },
  { catalogId: 'agents-fundamentals', guideId: 'what-is-an-ai-agent' },
] as const;

function contextualLessonUrl(pathId: string, lesson: { catalogId: string; guideId: string }) {
  return `/learn/${pathId}/${lesson.catalogId}/${lesson.guideId}/`;
}

async function documentStart(page: Page) {
  return page.evaluate(() => performance.timeOrigin);
}

test('serves both translations directly without JavaScript', async ({ browser, baseURL }) => {
  const page = await browser.newPage({ baseURL, javaScriptEnabled: false });
  try {
    for (const [locale, title] of [
      ['fr', titleFr],
      ['en', titleEn],
    ]) {
      const response = await page.goto((locale === 'en' ? '/en' : '') + path);
      expect(response?.status()).toBe(200);
      await expect(page.getByRole('heading', { level: 1, name: title })).toBeVisible();
      await expect(page.getByRole('link', { name: 'Handbook', exact: true })).toBeVisible();
      await expect(page.locator('html')).toHaveAttribute('lang', locale);
      await expect(page.locator('link[rel=alternate][hreflang]')).toHaveCount(2);
    }
    await page.goto('/');
    await expect(
      page.getByRole('heading', { level: 1, name: 'Comprendre. Concevoir. Construire.' }),
    ).toBeVisible();
    await expect(page.getByRole('link', { name: 'English' })).toHaveAttribute('href', '/en/');
    await page.getByRole('link', { name: 'English' }).click();
    await expect(page).toHaveURL('/en/');
    await expect(page.getByRole('link', { name: 'Français' })).toHaveAttribute('href', '/');
    expect((await page.goto('/fr' + path))?.status()).toBe(404);
  } finally {
    await page.close();
  }
});

test('browses learning paths from the unified bilingual home page', async ({ page }) => {
  await page.setViewportSize({ width: 1536, height: 1300 });
  await page.goto('/');
  await expect(
    page.getByRole('heading', { level: 1, name: 'Comprendre. Concevoir. Construire.' }),
  ).toBeVisible();
  const featuredIntroPath = page.locator('a[href="/ai-llm-introduction/"]').first();
  await expect(featuredIntroPath).toBeVisible();
  await featuredIntroPath.click();
  await expect(page).toHaveURL('/ai-llm-introduction/');
  await expect(
    page.getByRole('heading', { level: 1, name: 'Découvrir l’IA et les LLM' }),
  ).toBeVisible();
  await page.goBack();
  await expect(page).toHaveURL('/');
  await page.getByRole('link', { name: 'Explorer les parcours' }).click();
  await expect(page).toHaveURL('/#catalogs');
  const catalogHeading = page.getByRole('heading', { name: 'IA & LLM' });
  await expect
    .poll(() =>
      catalogHeading.evaluate(
        (heading) =>
          heading.getBoundingClientRect().top -
          document.querySelector('.site-header')!.getBoundingClientRect().bottom,
      ),
    )
    .toBeLessThan(32);
  await expect(page.getByRole('link', { name: /Approfondir les LLM/ })).toHaveAttribute(
    'href',
    '/llm-fundamentals/',
  );
  await expect(page.getByRole('link', { name: /Tooling moderne/ })).toHaveAttribute(
    'href',
    '/tooling-essentials/',
  );
  await expect(page.getByRole('link', { name: /Architecture front-end/ })).toHaveAttribute(
    'href',
    '/frontend-architecture/',
  );

  await page.getByRole('link', { name: 'English', exact: true }).click();
  await expect(page).toHaveURL('/en/');
  await expect(
    page.getByRole('heading', { level: 1, name: 'Understand. Design. Build.' }),
  ).toBeVisible();
  await page.getByRole('link', { name: /Prompting Fundamentals/ }).click();
  await expect(page).toHaveURL('/en/prompting-fundamentals/');
  await expect(
    page.getByRole('heading', { level: 1, name: 'Prompting Fundamentals' }),
  ).toBeVisible();
  await page.getByRole('link', { name: titleEn }).click();
  await expect(page).toHaveURL(
    '/en/learn/prompting-fundamentals/prompting-fundamentals/what-is-a-prompt/',
  );
  await page.goBack();
  await expect(page).toHaveURL('/en/prompting-fundamentals/');
  await page.getByRole('link', { name: 'All learning paths' }).click();
  await expect(page).toHaveURL('/en/#catalogs');
  await expect(page.getByRole('heading', { name: 'AI & LLM' })).toBeInViewport();
});

test('shows all AI and LLM paths in a responsive grid without JavaScript', async ({
  browser,
  baseURL,
}) => {
  const page = await browser.newPage({ baseURL, javaScriptEnabled: false });
  const orderedPaths = [
    'ai-llm-introduction',
    'llm-fundamentals',
    'prompting-fundamentals',
    'prompting-advanced',
    'llm-evaluation-limits',
    'llm-architecture',
    'rag-fundamentals',
    'rag-implementation',
    'rag-advanced',
    'ai-engineering-practices',
    'agents-fundamentals',
    'agents-orchestration-workflows',
    'ai-production-operations',
    'model-training-alignment',
    'model-optimization-deployment',
  ];
  try {
    for (const [path, title] of [
      ['/', 'IA & LLM'],
      ['/en/', 'AI & LLM'],
    ]) {
      await page.goto(path);
      const links = page.getByRole('region', { name: title }).getByRole('link');
      await expect(links).toHaveCount(orderedPaths.length);
      expect(
        await links.evaluateAll((cards) => cards.map((card) => card.getAttribute('href'))),
      ).toEqual(orderedPaths.map((id) => `${path}${id}/`));
      for (const [width, expectedRows] of [
        [1280, [3, 3, 3, 3, 3]],
        [768, [2, 2, 2, 2, 2, 2, 2, 1]],
        [320, orderedPaths.map(() => 1)],
      ] as const) {
        await page.setViewportSize({ width, height: 900 });
        for (const link of await links.all()) await expect(link).toBeVisible();
        const rows = await links.evaluateAll((cards) => {
          const counts = new Map<number, number>();
          for (const card of cards) {
            const { top } = card.getBoundingClientRect();
            counts.set(top, (counts.get(top) ?? 0) + 1);
          }
          return Array.from(counts.values());
        });
        expect(rows).toEqual(expectedRows);
        expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
      }
      const ragPath = path === '/' ? '/rag-fundamentals/' : '/en/rag-fundamentals/';
      await links
        .filter({ has: page.getByRole('heading', { name: /RAG/ }) })
        .and(page.locator('a[href="' + ragPath + '"]'))
        .click();
      await expect(page).toHaveURL(ragPath);
      const start = page.getByRole('link', { name: /Commencer le parcours|Start learning path/ });
      await start.click();
      await expect(page.getByText(/^(Leçon 1 sur 7|Lesson 1 of 7)$/)).toBeVisible();
    }
  } finally {
    await page.close();
  }
});

test('lists the deeper LLM lessons in order, including the shared agent lesson', async ({
  page,
}) => {
  const pathId = 'llm-fundamentals';
  const deeperLessons = [
    'generative-ai-definition-and-use-cases',
    'different-types-of-ai-models',
    'tokenization',
    'embeddings',
  ].map((guideId) => contextualLessonUrl(pathId, { catalogId: pathId, guideId }));
  const agentLesson = contextualLessonUrl(pathId, introLessons[6]);
  deeperLessons.push(agentLesson);

  for (const [prefix, title, lessonsLabel, prerequisitesLabel] of [
    ['', 'Approfondir les LLM', 'Leçons du parcours', 'Prérequis conseillés'],
    ['/en', 'Explore LLMs in depth', 'Lessons in this path', 'Suggested prerequisites'],
  ]) {
    await page.goto(`${prefix}/${pathId}/`);
    await expect(page.getByRole('heading', { level: 1, name: title })).toBeVisible();
    const lessons = page.getByRole('region', { name: lessonsLabel }).getByRole('link');
    await expect(lessons).toHaveCount(deeperLessons.length);
    expect(
      await lessons.evaluateAll((links) => links.map((link) => link.getAttribute('href'))),
    ).toEqual(deeperLessons.map((url) => prefix + url));

    await lessons.last().click();
    await expect(page).toHaveURL(prefix + agentLesson);
    await expect(page.getByText(/^(Leçon 5 sur 5|Lesson 5 of 5)$/)).toBeVisible();
    await page.goto(`${prefix}/${pathId}/`);

    await lessons.nth(2).click();
    const prerequisites = page.getByRole('region', { name: prerequisitesLabel });
    await prerequisites.getByRole('link', { name: /^Tokens/ }).click();
    await expect(page).toHaveURL(`${prefix}/${pathId}/tokens/`);
    const introTokens = prefix + contextualLessonUrl(introPathId, introLessons[3]);
    await expect(page.locator(`a[href="${introTokens}"]`)).toBeVisible();
    const removedContext = prefix + contextualLessonUrl(pathId, introLessons[3]);
    expect((await page.goto(removedContext))?.status()).toBe(404);
  }
});

test('redirects legacy library URLs to the localized home page', async ({ page }) => {
  await page.goto('/en/library/#category-tooling');
  await expect(page).toHaveURL('/en/#category-tooling');
  await expect(page.getByRole('heading', { name: 'Tooling', exact: true })).toBeInViewport();
});

test('links from a guide breadcrumb to its category on the home page', async ({ page }) => {
  await page.goto('/en' + path);
  await page
    .getByRole('navigation', { name: 'Breadcrumb' })
    .getByRole('link', { name: 'AI & LLM' })
    .click();
  await expect(page).toHaveURL('/en/#category-ia-llm');
  await expect(page.getByRole('heading', { name: 'AI & LLM' })).toBeInViewport();
});

test('opens the French lesson index without JavaScript on mobile', async ({ browser, baseURL }) => {
  const page = await browser.newPage({
    baseURL,
    javaScriptEnabled: false,
    viewport: { width: 320, height: 800 },
  });
  try {
    await page.goto('/');
    await expect(
      page.getByRole('heading', { level: 1, name: 'Comprendre. Concevoir. Construire.' }),
    ).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
    await page.getByRole('link', { name: 'Leçons', exact: true }).click();
    await expect(page).toHaveURL('/guides/');
    await expect(page.getByRole('heading', { name: 'Toutes les leçons' })).toBeVisible();
    await expect(page.getByRole('link', { name: titleFr })).toBeVisible();
  } finally {
    await page.close();
  }
});

test('combines lesson filters and resets the results on mobile', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/en/guides/');
  await expect(page.getByRole('link', { name: 'Lessons', exact: true })).toBeVisible();
  await expect(page.getByRole('heading', { level: 1, name: 'All lessons' })).toBeVisible();
  const results = page.getByRole('region', { name: 'All lessons' });
  const guide = results.getByRole('link', { name: titleEn });
  await expect(guide).toBeVisible();
  await page.getByText('Topics', { exact: true }).click();
  await page.getByRole('checkbox', { name: 'AI & LLM', exact: true }).check();
  await expect(page).toHaveURL((url) => url.searchParams.has('topics'));
  await expect(guide).toBeVisible();
  await page.getByRole('checkbox', { name: 'Advanced', exact: true }).check();
  await expect(guide).toBeHidden();
  await expect(page.getByRole('checkbox', { name: 'Advanced', exact: true })).toBeChecked();
  await page.getByRole('button', { name: 'Clear filters' }).click();
  await expect(page).toHaveURL('/en/guides/');
  await expect(guide).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(375);
});

test('restores the filtered index and opens translations without a document reload', async ({
  page,
}) => {
  await page.goto('/en/guides/?topics=ia-llm');
  const start = await documentStart(page);
  await page.getByRole('link', { name: titleEn }).click();
  await expect(page.getByRole('heading', { level: 1, name: titleEn })).toBeVisible();
  await expect(page).toHaveURL('/en' + path);
  expect(await documentStart(page)).toBe(start);

  await page.getByRole('navigation', { name: 'Language' }).locator('summary').click();
  await page.getByRole('link', { name: 'Français' }).click();
  await expect(page.getByRole('heading', { level: 1, name: titleFr })).toBeVisible();
  await expect(page).toHaveURL(path);
  expect(await documentStart(page)).toBe(start);

  await page.goBack();
  await page.goBack();
  await expect(page).toHaveURL(
    (url) => url.pathname === '/en/guides/' && url.searchParams.has('topics'),
  );
  await expect(page.getByRole('link', { name: titleEn })).toBeVisible();
  await page.getByText('Topics (1)', { exact: true }).click();
  await expect(page.getByRole('checkbox', { name: 'AI & LLM', exact: true })).toBeChecked();
});

test('reloading a French deep link keeps its unprefixed URL', async ({ page }) => {
  await page.goto(path);
  expect((await page.reload())?.status()).toBe(200);
  await expect(page).toHaveURL(path);
  await expect(page.getByRole('heading', { level: 1, name: titleFr })).toBeVisible();
});

test('renders code and diagrams and makes the table of contents navigable', async ({ page }) => {
  await page.goto('/en/frontend-architecture/react-micro-frontends/');
  await expect(page.getByRole('img', { name: 'Diagram' }).locator('svg')).toBeVisible();
  await expect(
    page.locator('pre code').filter({ hasText: 'registerApplication' }).first(),
  ).toBeVisible();
  await page.getByRole('link', { name: 'Change a URL, not the shell' }).click();
  await expect(page).toHaveURL(/#change-a-url-not-the-shell$/);
  await expect(page.getByRole('heading', { name: 'Change a URL, not the shell' })).toBeInViewport();
});

test('keeps the guide readable on a narrow dark display', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.emulateMedia({ colorScheme: 'dark', reducedMotion: 'reduce' });
  await page.goto('/en/frontend-architecture/react-micro-frontends/');

  await expect(page.locator('html')).toHaveCSS('color-scheme', 'dark');
  const summary = page.locator('summary').filter({ hasText: 'On this page' });
  const section = page.getByRole('link', { name: 'Connect a route to its application' });
  await expect(section).toBeHidden();
  await summary.click();
  await section.click();
  await expect(page).toHaveURL(/#connect-a-route-to-its-application$/);

  const code = page.locator('pre').filter({ hasText: 'registerApplication' }).first();
  expect(await code.evaluate((block) => block.scrollWidth > block.clientWidth)).toBe(true);
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth),
  ).toBeLessThanOrEqual(0);
});

test('follows the introductory lessons in order and preserves both path boundaries', async ({
  page,
}) => {
  await page.goto(contextualLessonUrl(introPathId, introLessons[0]));

  for (const [index, lesson] of introLessons.entries()) {
    await expect(page).toHaveURL(contextualLessonUrl(introPathId, lesson));
    await expect(
      page.getByText(`Leçon ${index + 1} sur ${introLessons.length}`, { exact: true }),
    ).toBeVisible();

    const previous = page.getByRole('link', { name: /^Leçon précédente/ });
    if (index === 0) {
      await expect(previous).toHaveCount(0);
    } else {
      await expect(previous).toHaveAttribute(
        'href',
        contextualLessonUrl(introPathId, introLessons[index - 1]!),
      );
    }

    const next = page.getByRole('link', { name: /^Leçon suivante/ });
    const nextLesson = introLessons[index + 1];
    if (!nextLesson) {
      await expect(next).toHaveCount(0);
    } else {
      await expect(next).toHaveAttribute('href', contextualLessonUrl(introPathId, nextLesson));
      await next.click();
    }
  }
});

test('lists both learning paths on a directly opened shared lesson', async ({ page }) => {
  await page.goto('/llm-evaluation-limits/llm-limitations/');

  const introContext = contextualLessonUrl(introPathId, introLessons[5]);
  const evaluationContext = contextualLessonUrl('llm-evaluation-limits', introLessons[5]);
  await expect(page.locator(`a[href="${introContext}"]`)).toBeVisible();
  await expect(page.locator(`a[href="${evaluationContext}"]`)).toBeVisible();
  await expect(page.getByRole('link', { name: /^(Leçon précédente|Leçon suivante)/ })).toHaveCount(
    0,
  );
});

test('uses the selected path context for shared-lesson navigation', async ({ page }) => {
  const sharedLesson = introLessons[5];
  const introContext = contextualLessonUrl(introPathId, sharedLesson);
  await page.goto(introContext);
  await expect(page.getByRole('link', { name: /^Leçon précédente/ })).toHaveAttribute(
    'href',
    contextualLessonUrl(introPathId, introLessons[4]),
  );
  await expect(page.getByRole('link', { name: /^Leçon suivante/ })).toHaveAttribute(
    'href',
    contextualLessonUrl(introPathId, introLessons[6]),
  );

  const evaluationContext = contextualLessonUrl('llm-evaluation-limits', sharedLesson);
  await page.goto(evaluationContext);
  await expect(page.getByRole('link', { name: /^Leçon précédente/ })).toHaveAttribute(
    'href',
    contextualLessonUrl('llm-evaluation-limits', {
      catalogId: 'llm-evaluation-limits',
      guideId: 'model-biases',
    }),
  );
  await expect(page.getByRole('link', { name: /^Leçon suivante/ })).toHaveAttribute(
    'href',
    contextualLessonUrl('llm-evaluation-limits', {
      catalogId: 'llm-evaluation-limits',
      guideId: 'how-to-evaluate-an-ai-response',
    }),
  );
});

test('returns 404 when a lesson is not part of the selected learning path', async ({ page }) => {
  const response = await page.goto(
    '/learn/ai-llm-introduction/llm-evaluation-limits/open-source-vs-proprietary-models/',
  );
  expect(response?.status()).toBe(404);
});

test('preserves lesson context when switching language', async ({ page }) => {
  const sharedLesson = contextualLessonUrl(introPathId, introLessons[5]);
  await page.goto(sharedLesson);
  await expect(page.getByText('Leçon 6 sur 7', { exact: true })).toBeVisible();

  await page.getByRole('navigation', { name: 'Langue' }).locator('summary').click();
  await page.getByRole('link', { name: 'English', exact: true }).click();
  await expect(page).toHaveURL(`/en${sharedLesson}`);
  await expect(page.getByText('Lesson 6 of 7', { exact: true })).toBeVisible();
  await expect(page.getByRole('link', { name: /^Next lesson/ })).toHaveAttribute(
    'href',
    `/en${contextualLessonUrl(introPathId, introLessons[6])}`,
  );
});

test('links the contextual context-window lesson to its token prerequisite', async ({ page }) => {
  await page.goto(contextualLessonUrl(introPathId, introLessons[4]));

  const prerequisites = page
    .locator('section')
    .filter({ has: page.getByRole('heading', { name: 'Prérequis conseillés' }) });
  await expect(
    prerequisites.locator(`a[href="${contextualLessonUrl(introPathId, introLessons[3])}"]`),
  ).toBeVisible();
});

test('opens a prerequisite outside the current path without assigning it the wrong context', async ({
  page,
}) => {
  await page.goto('/en/learn/llm-architecture/llm-architecture/how-does-an-llm-generate-text/');
  const prerequisites = page.getByRole('region', { name: 'Suggested prerequisites' });
  await prerequisites.getByRole('link', { name: /^Tokens/ }).click();
  await expect(page).toHaveURL('/en/llm-fundamentals/tokens/');
  await expect(page.getByRole('heading', { level: 1, name: /^Tokens/ })).toBeVisible();
  await expect(page.getByRole('link', { name: /^Next lesson/ })).toHaveCount(0);
});

test('introduces agents before the technical path in both languages', async ({ page }) => {
  const lesson = introLessons[6];
  const { catalogId, guideId } = lesson;
  const introLesson = contextualLessonUrl(introPathId, lesson);
  for (const [prefix, title, startLabel, prerequisitesLabel] of [
    ['', 'Construire des agents IA', 'Commencer le parcours', 'Prérequis conseillés'],
    ['/en', 'Build AI Agents', 'Start learning path', 'Suggested prerequisites'],
  ]) {
    await page.goto(`${prefix}/${catalogId}/`);
    await expect(page.getByRole('heading', { level: 1, name: title })).toBeVisible();
    await expect(
      page.locator(`a[href="${prefix}${contextualLessonUrl(catalogId, lesson)}"]`),
    ).toHaveCount(0);
    await page.getByRole('link', { name: startLabel }).click();
    await expect(page).toHaveURL(`${prefix}/learn/${catalogId}/${catalogId}/function-calling/`);
    const prerequisites = page.getByRole('region', { name: prerequisitesLabel });
    await prerequisites.getByRole('link').click();
    await expect(page).toHaveURL(`${prefix}/${catalogId}/${guideId}/`);
    const deeperLesson = contextualLessonUrl('llm-fundamentals', lesson);
    await expect(page.locator(`a[href="${prefix}${deeperLesson}"]`)).toBeVisible();
    await page.locator(`a[href="${prefix}${introLesson}"]`).click();
    await expect(page).toHaveURL(prefix + introLesson);
    await expect(page.getByText(/^(Leçon 7 sur 7|Lesson 7 of 7)$/)).toBeVisible();
    expect((await page.goto(prefix + contextualLessonUrl(catalogId, lesson)))?.status()).toBe(404);
  }
});

test('navigates the introductory path without JavaScript on mobile', async ({
  browser,
  baseURL,
}) => {
  const page = await browser.newPage({
    baseURL,
    javaScriptEnabled: false,
    viewport: { width: 320, height: 800 },
  });
  try {
    await page.goto('/ai-llm-introduction/');
    await page
      .locator(`a[href="${contextualLessonUrl(introPathId, introLessons[0])}"]`)
      .first()
      .click();
    await expect(page).toHaveURL(contextualLessonUrl(introPathId, introLessons[0]));
    await expect(page.getByText('Leçon 1 sur 7', { exact: true })).toBeVisible();
    await page.getByRole('link', { name: /^Leçon suivante/ }).click();
    await expect(page).toHaveURL(contextualLessonUrl(introPathId, introLessons[1]));
    await expect(page.getByText('Leçon 2 sur 7', { exact: true })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
  } finally {
    await page.close();
  }
});

test('uses the dark theme without JavaScript even on a light system', async ({
  browser,
  baseURL,
}) => {
  const page = await browser.newPage({ baseURL, javaScriptEnabled: false, colorScheme: 'light' });
  try {
    await page.goto('/en' + path);
    await expect(page.locator('html')).toHaveCSS('color-scheme', 'dark');
    await expect(page.getByRole('heading', { level: 1, name: titleEn })).toBeVisible();
  } finally {
    await page.close();
  }
});
