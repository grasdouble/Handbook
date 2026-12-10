Pour développer une interface React, il faut un serveur local qui réagit aux changements et une commande qui prépare les fichiers à déployer. Vite fournit les deux. Dans cette leçon, vous allez lancer une interface de support, la modifier et produire son premier build.

## Lancer le serveur de développement

Utilisez une version de Node.js compatible avec le [guide Vite](https://vite.dev/guide/), puis créez le projet React et TypeScript :

```bash
pnpm create vite support-ui --template react-ts --no-interactive
cd support-ui
pnpm install
pnpm dev
```

Ouvrez l’adresse affichée dans le terminal. Dans `src/App.tsx`, remplacez le texte d’un titre par « Tickets de support ». Vérifiez que le navigateur affiche le changement sans que vous relanciez le serveur. C’est l’intérêt de la mise à jour à chaud : Vite sert les modules nécessaires à la demande et peut mettre à jour le module modifié sans reconstruire toute l’application.

## Distinguer développement et build

Arrêtez le serveur de développement, puis lancez les commandes suivantes :

```bash
pnpm build
pnpm preview
```

Le build crée les fichiers déployables dans `dist/`. `preview` sert cette sortie localement : vérifiez que votre titre est toujours présent. Ce n’est pas un serveur de production. La [documentation du build](https://vite.dev/guide/build) explique comment adapter la sortie à votre hébergement.

Vite transforme TypeScript en JavaScript, mais ne vérifie pas les types lui-même. Le starter React TypeScript lance aussi `tsc -b` dans son script `build`. Votre application peut donc s’afficher avec `pnpm dev` alors que `pnpm build` échoue sur une erreur de type.

## Configurer seulement ce dont l’interface a besoin

Si l’interface doit connaître l’URL publique d’une API, ajoutez `VITE_API_URL=https://api.example.com` dans `.env` et redémarrez le serveur. Le code client peut lire cette chaîne via `import.meta.env.VITE_API_URL`. Toute valeur exposée au navigateur est publique : ne préfixez jamais une clé privée avec `VITE_`. Consultez le [guide des variables d’environnement](https://vite.dev/guide/env-and-mode.html) pour séparer les valeurs de développement et de production.

Si des imports comme `../../../components/Ticket` deviennent fréquents, un alias peut aider. Déclarez `@` vers un chemin absolu de `src/` dans [`resolve.alias`](https://vite.dev/config/shared-options.html#resolve-alias) et faites correspondre `@/*` à `./src/*` dans `compilerOptions.paths` de `tsconfig.app.json`. Vérifiez ensuite le même import dans l’éditeur et dans le build. Sans ce besoin, gardez la configuration du starter.

## À retenir

- `pnpm dev` sert les sources et reflète vos changements pendant le développement.
- `pnpm build` produit les fichiers déployables ; `pnpm preview` permet de les contrôler localement.
- Le serveur de développement, la vérification TypeScript et les variables publiques du navigateur répondent à des besoins différents.
