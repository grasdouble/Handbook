Suppose a support interface and a command-line tool need to share the definition of a ticket. Instead of copying the type into both applications, put it in a package in the same repository. A pnpm workspace lets you declare that local dependency and run commands in the right package.

## Declare the workspace projects

Put the interface in `apps/support/` and the types in `packages/ticket-types/`. Each directory has a `package.json` that names its package: `@support/ui` for the interface and `@support/ticket-types` for the types. The root `package.json` can remain private.

At the root, create [`pnpm-workspace.yaml`](https://pnpm.io/pnpm-workspace_yaml):

```yaml
packages:
  - 'apps/*'
  - 'packages/*'
```

The patterns select directories containing packages; the root is also part of the workspace. By default, pnpm installs dependencies from the root and uses a shared lockfile. You do not have to run a separate install inside each directory.

## Make the local dependency explicit

In the `package.json` for `@support/ui`, add the following dependency entry without overwriting the others:

```json
{
  "dependencies": {
    "@support/ticket-types": "workspace:*"
  }
}
```

[`workspace:*`](https://pnpm.io/workspaces#workspace-protocol-workspace) means “use the package from this workspace, or fail.” If the name in `packages/ticket-types/package.json` does not match, pnpm will not fall back to the registry. The workspace does not create the package's entry point either. For this example, define it in the types package's `package.json`:

```json
{
  "name": "@support/ticket-types",
  "version": "0.0.0",
  "private": true,
  "types": "index.d.ts"
}
```

Add `packages/ticket-types/index.d.ts`:

```typescript
export type Ticket = { id: string; subject: string };
```

## Install together, run in the right place

From the root, install dependencies and run the interface’s existing `dev` script:

```bash
pnpm install
pnpm --filter @support/ui run dev
```

After installation, `import type { Ticket } from '@support/ticket-types'` should work in a TypeScript file in the interface. Verify it with the interface's build or type-check script: starting the development server alone does not verify a type import.

Check that the command launches only the interface. By contrast, `pnpm -r --if-present run build` runs the `build` script in workspace packages that define it. The [filtering guide](https://pnpm.io/filtering) explains how to target a package or its dependencies.

The workspace links packages; it does not decide when to release them. If you publish a package, pnpm converts its `workspace:` references to conventional version ranges when packing it. A tool such as [Changesets](https://pnpm.io/using-changesets) can help coordinate versions and release notes independently of your local install.

## Key takeaways

- `pnpm-workspace.yaml` defines which packages share the install workflow.
- `workspace:*` requires a local dependency, with no registry fallback.
- `--filter` selects a package; `-r` runs a script across packages.
