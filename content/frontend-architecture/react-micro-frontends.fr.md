Une interface de support propose une liste de tickets et une page de rapports. Si les deux équipes attendent la même fenêtre de livraison, extraire des composants React ne suffit pas : la livraison reste commune. Cette leçon montre comment une frontière de déploiement permet de mettre à jour les tickets sans reconstruire les rapports.

## Quand séparer les déploiements

Un micro-frontend est une partie de l’interface que l’on peut livrer séparément. Cette autonomie vaut surtout quand plusieurs équipes possèdent des fonctionnalités distinctes et que la coordination des livraisons les ralentit déjà. Elle a un coût : il faut notamment gérer les versions compatibles et identifier les pannes qui traversent les frontières. Si une seule équipe livre l’ensemble sans difficulté, un monolithe modulaire garde les avantages du découpage avec moins de contraintes.

## Relier une route à son application

Avec [single-spa](https://single-spa.js.org/docs/configuration/), le shell est le point d’entrée commun. Il active les applications selon l’URL et leur délègue le rendu. Il ne décide ni comment afficher les tickets ni comment calculer les rapports.

```mermaid
flowchart LR
  Route["/tickets"] --> Shell["Shell single-spa"]
  Shell --> Map["Table des imports"]
  Map --> Tickets["Module Tickets"]
```

Sur `/tickets`, le shell charge la version des tickets indiquée dans la table des imports.

```typescript
import { registerApplication, start } from 'single-spa';

registerApplication({
  name: '@support/tickets',
  app: () => import('@support/tickets'),
  activeWhen: '/tickets',
});

start();
```

Le module chargé fournit les [fonctions de cycle de vie](https://single-spa.js.org/docs/building-applications/) : `bootstrap` initialise l’application une fois, `mount` monte l’interface et `unmount` la retire quand la route n’est plus active. Avec [React](https://react.dev/reference/react-dom/client/createRoot), créez une racine pour le conteneur du montage, puis démontez-la et libérez sa référence dans `unmount`. Si vous partagez React, vérifiez que les composants et leur moteur de rendu utilisent la même instance ; sinon, [les hooks peuvent échouer](https://react.dev/warnings/invalid-hook-call-warning).

## Changer une URL, pas le shell

Dans ce montage, le build du shell laisse le nom `@support/tickets` en import externe. Une [import map](https://developer.mozilla.org/fr/docs/Web/HTML/Reference/Elements/script/type/importmap), chargée avant les modules qui l’utilisent, le traduit en URL :

```json
{
  "imports": {
    "@support/tickets": "/releases/tickets/1.2.0/entry.js",
    "@support/reports": "/releases/reports/2.0.0/entry.js"
  }
}
```

Pour livrer les tickets en `1.2.1`, publiez le nouveau fichier puis modifiez uniquement l’URL de `@support/tickets`. Le test de la frontière est simple : les rapports doivent continuer à charger leur fichier `2.0.0`, sans reconstruction. Gardez la version précédente disponible pour revenir à son URL en cas de régression.

## À retenir

- Séparez les déploiements pour résoudre un besoin d’autonomie, pas seulement pour découper le code.
- Le shell choisit l’application à monter ; chaque application possède son rendu et son nettoyage.
- Une table d’imports versionnée rend possible une mise à jour ciblée et réversible.
