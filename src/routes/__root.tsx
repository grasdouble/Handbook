import type { ReactNode } from 'react';
import {
  HeadContent,
  Link,
  Outlet,
  Scripts,
  createRootRoute,
  useLocation,
} from '@tanstack/react-router';
import { languageSegment } from '../../site.mjs';
import { HandbookIcon } from '../components/HandbookIcon';
import { normalizeFilters } from '../filters';
import type { Language } from '../library';
import '@grasdouble/lufa_design-system-tokens/tokens.css';
import '@grasdouble/lufa_design-system/style.css';
import '../handbook.css';
import '../guide-page.css';

const emptyFilters = normalizeFilters({});

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { name: 'color-scheme', content: 'dark' },
      { title: 'Handbook' },
    ],
    links: [{ rel: 'icon', type: 'image/svg+xml', href: '/handbook-mark.svg' }],
  }),
  shellComponent: Document,
  component: Outlet,
  notFoundComponent: NotFound,
});

const shellLabels = {
  fr: {
    skip: 'Aller au contenu',
    navigation: 'Navigation principale',
    library: 'Parcours',
    lessons: 'Leçons',
    languages: 'Langue',
  },
  en: {
    skip: 'Skip to content',
    navigation: 'Main navigation',
    library: 'Learning paths',
    lessons: 'Lessons',
    languages: 'Language',
  },
};

function Document({ children }: { children: ReactNode }) {
  const pathname = useLocation({ select: ({ pathname }) => pathname });
  const segments = pathname.split('/').slice(1);
  const language = segments[0] === 'en' ? 'en' : 'fr';
  const lang = languageSegment(language);
  const [section, second, third, fourth] = lang ? segments.slice(1) : segments;
  const pathId = section === 'learn' && fourth ? second : undefined;
  const catalogId = pathId ? third : section;
  const guideId = pathId ? fourth : second;
  const labels = shellLabels[language];
  const isGuide = Boolean(catalogId && guideId);
  const translation = { activeLanguage: language, pathId, catalogId, guideId } as const;
  return (
    <html lang={language} data-theme="handbook" data-mode="dark">
      <head>
        <HeadContent />
      </head>
      <body>
        <a className="skip-link" href="#main-content">
          {labels.skip}
        </a>
        <header className={isGuide ? 'site-header site-header-guide' : 'site-header'}>
          <div className="site-header-inner">
            <Link className="site-brand" to="/{-$lang}/" params={{ lang }}>
              <img src="/handbook-mark.svg" width="40" height="32" alt="" />
              <span>GrasDouble</span>
              <span className="site-brand-product">Handbook</span>
            </Link>
            <nav className="site-nav" aria-label={labels.navigation}>
              <Link to="/{-$lang}/" params={{ lang }} activeOptions={{ exact: true }}>
                Handbook
              </Link>
              <Link
                to="/{-$lang}/guides/"
                params={{ lang }}
                search={emptyFilters}
                data-section-active={isGuide || undefined}
              >
                {labels.lessons}
              </Link>
            </nav>
            <nav className="site-language" aria-label={labels.languages}>
              {isGuide ? (
                <details key={language} className="guide-language-menu">
                  <summary aria-label={labels.languages}>
                    {language.toUpperCase()}
                    <HandbookIcon name="down" />
                  </summary>
                  <TranslationLink {...translation} />
                </details>
              ) : (
                <TranslationLink {...translation} />
              )}
            </nav>
          </div>
        </header>
        <main className="site-main" id="main-content" tabIndex={-1}>
          {children}
        </main>
        <Scripts />
      </body>
    </html>
  );
}

function TranslationLink({
  activeLanguage,
  pathId,
  catalogId,
  guideId,
}: {
  activeLanguage: Language;
  pathId?: string;
  catalogId?: string;
  guideId?: string;
}) {
  const language = activeLanguage === 'fr' ? 'en' : 'fr';
  const lang = languageSegment(language);
  const props = {
    lang: language,
    hrefLang: language,
    children: (
      <>
        <HandbookIcon name="globe" />
        {language === 'en' ? 'English' : 'Français'}
      </>
    ),
  };
  if (catalogId && guideId) {
    if (pathId) {
      return (
        <Link
          {...props}
          to="/{-$lang}/learn/$pathId/$catalogId/$guideId/"
          params={{ lang, pathId, catalogId, guideId }}
        />
      );
    }
    return (
      <Link {...props} to="/{-$lang}/$catalogId/$guideId/" params={{ lang, catalogId, guideId }} />
    );
  }
  if (catalogId === 'guides') {
    return <Link {...props} to="/{-$lang}/guides/" params={{ lang }} search={normalizeFilters} />;
  }
  if (catalogId) return <Link {...props} to="/{-$lang}/$catalogId/" params={{ lang, catalogId }} />;
  return <Link {...props} to="/{-$lang}/" params={{ lang }} />;
}

function NotFound() {
  const language = useLocation({
    select: ({ pathname }) => (pathname.split('/')[1] === 'en' ? 'en' : 'fr'),
  });
  return (
    <div className="library-page">
      <h1>{language === 'fr' ? 'Page introuvable' : 'Page not found'}</h1>
      <Link to="/{-$lang}/" params={{ lang: languageSegment(language) }} hash="catalogs">
        {shellLabels[language].library}
      </Link>
    </div>
  );
}
