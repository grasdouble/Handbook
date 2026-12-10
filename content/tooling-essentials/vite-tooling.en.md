To develop a React interface, you need a local server that responds to edits and a command that prepares files for deployment. Vite provides both. In this lesson, you will start a support interface, edit it, and produce its first build.

## Start the development server

Use a Node.js version supported by the [Vite guide](https://vite.dev/guide/), then create a React and TypeScript project:

```bash
pnpm create vite support-ui --template react-ts --no-interactive
cd support-ui
pnpm install
pnpm dev
```

Open the address printed in the terminal. In `src/App.tsx`, change a heading to “Support tickets.” Check that the browser displays the change without restarting the server. This is the point of hot updates: Vite serves modules on demand and can update an edited module without rebuilding the entire application.

## Separate development from the build

Stop the development server, then run these commands:

```bash
pnpm build
pnpm preview
```

The build writes deployable files to `dist/`. The preview command serves those files locally: check that your heading is still there. It is not a production server. The [build guide](https://vite.dev/guide/build) explains how to adapt the output to your hosting environment.

Vite transforms TypeScript into JavaScript but does not check types itself. The React TypeScript starter also runs `tsc -b` as part of its `build` script. Your application can therefore appear under `pnpm dev` even when `pnpm build` fails on a type error.

## Configure only what the interface needs

If the interface needs a public API address, add `VITE_API_URL=https://api.example.com` to `.env` and restart the server. Client code can read the string as `import.meta.env.VITE_API_URL`. Anything exposed to the browser is public: never prefix a private key with `VITE_`. See the [environment variable guide](https://vite.dev/guide/env-and-mode.html) to separate development and production values.

If imports such as `../../../components/Ticket` become common, an alias can help. Point `@` at an absolute `src/` path with [`resolve.alias`](https://vite.dev/config/shared-options.html#resolve-alias) and map `@/*` to `./src/*` in `compilerOptions.paths` in `tsconfig.app.json`. Then check the same import in your editor and in the build. Until you need an alias, keep the starter configuration.

## Key takeaways

- `pnpm dev` serves source files and reflects your edits during development.
- `pnpm build` produces deployable files; `pnpm preview` lets you check them locally.
- The development server, TypeScript checks, and public browser variables serve different purposes.
