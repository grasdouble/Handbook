A support interface has a ticket list and a reports page. If both teams wait for the same release window, extracting React components will not help: deployment remains shared. This lesson shows how a deployment boundary lets you update tickets without rebuilding reports.

## When to split deployments

A micro-frontend is part of the interface that can ship separately. This matters when several teams own distinct features and release coordination already slows them down. It comes with a cost: you must manage compatible versions and diagnose failures that cross boundaries. If one team can ship the whole application easily, a modular monolith gives you code boundaries with fewer operational constraints.

## Connect a route to its application

With [single-spa](https://single-spa.js.org/docs/configuration/), the shell is the common entry point. It activates applications based on the URL and delegates rendering to them. It does not decide how to display tickets or calculate reports.

```mermaid
flowchart LR
  Route["/tickets"] --> Shell["single-spa shell"]
  Shell --> Map["Import map"]
  Map --> Tickets["Tickets module"]
```

On `/tickets`, the shell loads the ticket version named by the import map.

```typescript
import { registerApplication, start } from 'single-spa';

registerApplication({
  name: '@support/tickets',
  app: () => import('@support/tickets'),
  activeWhen: '/tickets',
});

start();
```

The loaded module provides [lifecycle functions](https://single-spa.js.org/docs/building-applications/): `bootstrap` initializes the application once, `mount` displays the interface, and `unmount` removes it when the route is no longer active. With [React](https://react.dev/reference/react-dom/client/createRoot), create a root for the mounted container, then unmount it and clear its reference in `unmount`. If you share React, check that the components and their renderer use the same instance; otherwise, [hooks can fail](https://react.dev/warnings/invalid-hook-call-warning).

## Change a URL, not the shell

In this setup, the shell build leaves `@support/tickets` as an external import. An [import map](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/script/type/importmap), loaded before the modules that use it, maps the name to a URL:

```json
{
  "imports": {
    "@support/tickets": "/releases/tickets/1.2.0/entry.js",
    "@support/reports": "/releases/reports/2.0.0/entry.js"
  }
}
```

To release Tickets `1.2.1`, publish the new file and change only the URL for `@support/tickets`. The boundary test is simple: Reports should keep loading its `2.0.0` file without a rebuild. Keep the previous version available so you can restore its URL if the new release regresses.

## Key takeaways

- Split deployments to give teams autonomy, not merely to divide the code.
- The shell selects which application to mount; each application owns its rendering and cleanup.
- A versioned import map makes targeted, reversible updates possible.
