# Handbook

Bilingual learning paths and short lessons on AI, software architecture, and developer tools.

## Run locally

Use the Node.js and pnpm versions in `.tool-versions`. The Lufa Design System is installed from GitHub Packages; set `NODE_AUTH_TOKEN` to a token with package read access.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

`pnpm build` creates a static site in `dist/client`. Run `pnpm preview` to serve those exact files locally. To check changes, run `pnpm lint`, `pnpm format:check`, `pnpm typecheck` (after the build), `pnpm test`, and `pnpm test:e2e` (after `pnpm exec playwright install chromium`).

French is served at `/`, `/guides/`, and unprefixed learning path and lesson URLs. English uses the same paths under `/en/`. A lesson also has a path-specific reading URL when followed as part of a learning path.

## Site theme

Handbook uses a dark theme regardless of the system color preference. `src/handbook.css` defines the shared palette, `src/catalog-library.css` styles the homepage and catalog cards, and `src/guide-page.css` styles the reading layout.

Lesson index filters for topic and difficulty can be shared in the URL.

## Edit a lesson or path

- Keep French and English lesson bodies in sibling `<guide-id>.fr.md` and `<guide-id>.en.md` files. Center each lesson on one objective, with a concrete example and a short `À retenir` / `Key takeaways` recap.
- Edit localized titles and descriptions and shared publication metadata in the source catalog’s `catalog.json`. Keep unfinished lessons marked `draft`. Publish once both translations and `publishedAt` are ready. The date does not schedule publication.
- `content/library.json` orders the topics and source catalogs. Each published catalog supplies a path with the title and description from its `catalog.json`, using the published lessons in `guides` order. Use `catalogLessons` to select and order lessons for an existing catalog path, or `learningPaths` to add a standalone path before the catalog paths. Both accept `catalog-id/guide-id` references so lessons can be shared without duplicating their text. Use `featured` to mark a standalone path as recommended on the home page.
- Use `prerequisites` in `content/library.json` to link to recommended lessons with the same reference format. Prerequisites are suggestions, not access restrictions.

## Publish

The repository can stay private if the organization’s GitHub plan supports Pages for private repositories. In Pages settings, select **GitHub Actions**, verify ownership of the domain, and set `handbook.grasdouble.fr` as the custom domain before creating a DNS `CNAME` that points to `grasdouble.github.io`. Enable **Enforce HTTPS** when available. GitHub ignores a repository `CNAME` file for custom Actions workflows.

Grant the repository read access to the Lufa packages in GitHub Packages. The workflow checks pull requests, then builds, verifies, and publishes `dist/client` on `main`.
