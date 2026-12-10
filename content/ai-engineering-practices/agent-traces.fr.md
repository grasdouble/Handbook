Lorsqu'un brouillon de réponse sur la connexion cite le mauvais document, une trace doit montrer la séquence qui l'a produit, et pas seulement un timeout à côté d'une réponse réussie. Cette leçon suit un ticket synthétique en lecture seule à travers la recherche, la rédaction, la validation et la revue humaine, sans placer le contenu du ticket dans les attributs de trace.

## Suivez une requête à travers ses spans

Une trace relie des opérations chronométrées, appelées spans, dans un contexte de requête. Le span racine représente l'interaction de support ; ses enfants représentent la recherche de documents autorisés, une tentative de modèle et la validation. Les relations parent-enfant montrent l'ordre et, lorsque des opérations sont parallèles, à quelle partie de la requête elles appartiennent. C'est différent d'un événement de log individuel et d'une métrique agrégée sur plusieurs requêtes.

[OpenTelemetry traces](https://opentelemetry.io/docs/concepts/signals/traces/) fournit une base portable. Des outils comme [LangSmith](https://docs.smith.langchain.com/) ou [Langfuse](https://langfuse.com/docs) peuvent ajouter une inspection adaptée aux workflows, mais la même politique de confidentialité doit s'appliquer aux spans exportés. Les [conventions sémantiques GenAI](https://opentelemetry.io/docs/specs/semconv/gen-ai/) peuvent guider les noms d'attributs ; vérifiez leur maturité et la version de votre instrumentation avant de dépendre d'un champ comme d'un contrat fixe.

```mermaid
sequenceDiagram
    participant Staff
    participant App as Support application
    participant Docs as Approved docs
    participant Model as Model service
    Staff->>App: Submit synthetic ticket
    App->>Docs: Retrieve current approved guide
    Docs-->>App: Return guide revision
    App->>Model: Request redacted draft
    Model-->>App: Return draft and source reference
    App->>App: Validate source and review status
    App-->>Staff: Present draft for human review
```
Légende : les spans suivent le parcours de la requête ; la validation et la revue du personnel restent sous la responsabilité de l'application.

## Ajoutez le contexte de décision sans le contenu du ticket

Les attributs utiles incluent l'identifiant de trace, le nom de l'opération, le statut, la durée, l'alias du modèle, le nombre de retries et la révision du document approuvé. Ne consignez un outil sélectionné ou une catégorie de validation que si cela est nécessaire et sûr. Évitez les prompts bruts, réponses, noms, adresses e-mail, jetons d'authentification, identifiants de compte et textes complets des documents. Tronquer un prompt n'est pas un caviardage fiable, et un hash peut encore révéler un texte prévisible. Préférez des valeurs catégorielles telles que `source_missing` ou `review_required` et des identifiants de corrélation opaques à courte durée de vie.

Si une tentative de modèle échoue et que la requête est relancée, représentez correctement la tentative et sa relation parentale. L'enquête pourra alors distinguer une recherche documentaire lente d'une génération en échec, ou voir que la validation a rejeté un brouillon après une réponse modèle réussie. Terminez les spans correctement en cas de succès comme d'échec pour qu'une opération abandonnée ne semble pas continuer indéfiniment. Alignez la conservation, les accès et les destinations d'export des traces sur la politique du système de support concerné.

## Posez une question ciblée avec la trace

Si une personne signale une mauvaise citation, suivez la trace depuis la racine jusqu'au span de recherche et comparez la révision enregistrée avec le guide daté attendu. Examinez ensuite le résultat de validation et le statut de revue finale. La trace aide à repérer l'endroit où la séquence a divergé ; à elle seule, elle ne prouve pas la qualité de la réponse ni la fréquence du problème. Utilisez un jeu d'évaluation pour la justesse et des métriques agrégées pour les taux. Une trace utile permet à une personne autorisée de repérer la dernière étape réussie et l'étape suivante en échec ou rejetée sans exposer le ticket.

## À retenir

- Les traces relient les spans en récit de requête ; les logs consignent des événements et les métriques résument des populations.
- Capturez des métadonnées d'opération sûres et le statut d'échec explicite, pas le texte brut du ticket.
- Utilisez les traces pour localiser un problème, puis les évaluations ou métriques pour en mesurer l'étendue.