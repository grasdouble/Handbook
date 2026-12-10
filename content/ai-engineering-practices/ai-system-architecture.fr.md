Cette leçon vous aide à distinguer la frontière du système de l'architecture interne d'une application. L'exemple est un assistant interne pour les demandes de connexion : il lit un guide produit daté et un ticket synthétique en lecture seule, prépare une réponse et laisse les changements importants à une personne.

## Dessinez les deux frontières

L'architecture système décrit la place du produit parmi les personnes et les dépendances externes : le personnel, les contrôles d'identité et d'accès, la documentation approuvée, un fournisseur de modèle ou un service de modèle local, ainsi que le processus existant de résolution des tickets. Elle rend visibles la propriété des données, les frontières de confiance et les responsabilités en cas de panne. L'architecture applicative décrit les composants internes du produit : réception des requêtes, recherche, adaptation au modèle, validation de la sortie et interface de revue. Un schéma système qui ne nomme que les services internes ignore les règles et les responsabilités ; un schéma applicatif qui masque ses composants internes ne peut pas guider l'implémentation.

Pour l'assistant, gardez le connecteur de tickets en lecture seule et utilisez une fixture synthétique telle que `TKT-SYN-014`. Un guide fictif intitulé « Guide de récupération de connexion, 2026-10-01 » permet de tester la fraîcheur des sources sans utiliser de dossiers clients. Caviardez noms, adresses e-mail, jetons d'authentification et identifiants de compte avant de construire le contexte du modèle. C'est l'application, et non le modèle, qui applique les autorisations du personnel et décide de ce qui peut être affiché.

## Suivez une requête dans le système

Un petit flux suffit à révéler les responsabilités importantes. Le modèle propose un texte ; le code applicatif le valide ; le personnel décide de l'utiliser ou non. Le modèle ne peut ni réinitialiser des identifiants ni modifier un compte. Si une personne doit ensuite effectuer un changement important, elle utilise le parcours autorisé existant et confirme elle-même le changement précis.

```mermaid
sequenceDiagram
    participant Staff
    participant App as Support application
    participant Docs as Dated product docs
    participant Model as Model service
    Staff->>App: Submit synthetic sign-in ticket
    App->>Docs: Read approved guide
    Docs-->>App: Guide text and revision date
    App->>Model: Send redacted context for a draft
    Model-->>App: Return draft and cited source
    App-->>Staff: Show draft for review
    Staff->>App: Accept or edit the reply
```
Légende : l'application récupère un contexte approuvé et présente un brouillon ; le personnel garde la décision.

## Prévoyez les pannes partielles

Précisez le comportement de chaque frontière lorsqu'une dépendance est indisponible. Si le guide ne peut pas être récupéré, indiquez que l'assistant ne dispose pas de source et renvoyez le ticket vers le processus manuel documenté. Si le modèle est indisponible ou renvoie une réponse invalide, n'inventez pas de réponse de secours. Limitez les tentatives et évitez de renvoyer inutilement du texte sensible. Lorsque la portabilité est requise, une passerelle telle que [LiteLLM](https://docs.litellm.ai/) peut isoler les formats de requête ; elle ne remplace pas les autorisations applicatives. De même, un modèle local change qui exploite l'infrastructure de service, pas qui est responsable du consentement ou de la revue.

Relisez le schéma avec les équipes produit, sécurité et exploitation. Demandez qui peut accéder au ticket, quelles données franchissent la frontière de l'application, quel composant conserve la révision du guide et qui peut désactiver les brouillons. Ces questions transforment l'architecture en carte des responsabilités plutôt qu'en liste de services à la mode. Pour aller plus loin, l'[architecture d'agent de Microsoft](https://learn.microsoft.com/en-us/agents/architecture/components-of-agent-architecture) et le [Top 10 OWASP LLM](https://genai.owasp.org/llm-top-10/) aident à examiner les frontières et les entrées non fiables.

## À retenir

- L'architecture système décrit les personnes, les règles et les dépendances externes ; l'architecture applicative décrit les composants internes.
- Gardez le modèle du côté brouillon de la frontière de confiance.
- Prévoyez un parcours manuel sûr en cas de source manquante ou de dépendance indisponible.