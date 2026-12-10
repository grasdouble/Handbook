Imaginez que l’interface de support et un outil en ligne de commande doivent partager la définition d’un ticket. Plutôt que de copier le type dans deux applications, vous pouvez le placer dans un package du même dépôt. Un workspace pnpm permet de déclarer cette dépendance locale et de lancer des commandes pour le bon package.

## Déclarer les projets du workspace

Placez l’interface dans `apps/support/` et les types dans `packages/ticket-types/`. Chaque dossier contient un `package.json` qui identifie son package : `@support/ui` pour l’interface, `@support/ticket-types` pour les types. Le `package.json` de la racine peut rester privé.

À la racine, écrivez le fichier [`pnpm-workspace.yaml`](https://pnpm.io/pnpm-workspace_yaml) :

```yaml
packages:
  - 'apps/*'
  - 'packages/*'
```

Les motifs sélectionnent les répertoires qui contiennent les packages ; la racine fait elle aussi partie du workspace. Par défaut, pnpm installe les dépendances depuis la racine et utilise un lockfile partagé. Vous n’avez pas à lancer une installation séparée dans chaque dossier.

## Rendre la dépendance locale explicite

Dans le `package.json` de `@support/ui`, ajoutez l’entrée de dépendance suivante, sans écraser les autres :

```json
{
  "dependencies": {
    "@support/ticket-types": "workspace:*"
  }
}
```

[`workspace:*`](https://pnpm.io/workspaces#workspace-protocol-workspace) signifie « utiliser le package de ce workspace, ou échouer ». Si le nom déclaré dans `packages/ticket-types/package.json` ne correspond pas, pnpm ne se rabat pas sur le registre. Le workspace ne crée pas non plus le point d’entrée du package. Pour cet exemple, définissez-le dans le `package.json` du package de types :

```json
{
  "name": "@support/ticket-types",
  "version": "0.0.0",
  "private": true,
  "types": "index.d.ts"
}
```

Ajoutez `packages/ticket-types/index.d.ts` :

```typescript
export type Ticket = { id: string; subject: string };
```

## Installer ensemble, exécuter au bon endroit

Depuis la racine, installez les dépendances puis lancez le script `dev` déjà présent dans l’interface :

```bash
pnpm install
pnpm --filter @support/ui run dev
```

Après l’installation, `import type { Ticket } from '@support/ticket-types'` doit fonctionner dans un fichier TypeScript de l’interface. Vérifiez-le avec son script de build ou de vérification des types : démarrer le serveur de développement ne suffit pas à contrôler un import de type.

Vérifiez que la commande démarre uniquement l’interface. À l’inverse, `pnpm -r --if-present run build` lance le script `build` des packages du workspace qui le définissent. Le [guide des filtres](https://pnpm.io/filtering) détaille comment cibler un package ou ses dépendances.

Le workspace relie les packages ; il ne décide pas quand les publier. Si vous publiez un package, pnpm convertit ses références `workspace:` en versions conventionnelles lors de la préparation du package. Un outil comme [Changesets](https://pnpm.io/using-changesets) peut ensuite vous aider à coordonner versions et notes de publication, indépendamment de l’installation locale.

## À retenir

- `pnpm-workspace.yaml` définit les packages qui partagent le flux d’installation.
- `workspace:*` impose une dépendance locale, sans repli sur le registre.
- `--filter` cible un package ; `-r` exécute un script dans plusieurs packages.
