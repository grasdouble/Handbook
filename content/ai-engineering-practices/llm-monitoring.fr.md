Une équipe support peut signaler que les brouillons sur les demandes de connexion deviennent moins utiles alors que les tableaux d'infrastructure restent au vert. Le monitoring aide à repérer des tendances et à choisir une réponse. Ici, l'assistant utilise un guide daté et des tickets synthétiques en lecture seule ; le personnel relit les brouillons et confirme les changements importants.

## Distinguez les signaux

Les métriques sont des mesures numériques agrégées sur plusieurs requêtes : distributions de latence, nombres d'erreurs ou proportion de brouillons nécessitant une revue. Les logs sont des événements structurés individuels, tandis que les traces relient les opérations d'une requête. Chaque signal répond à une question différente : une métrique peut montrer que les cas `source_missing` augmentent, une trace raconte ce qui s'est passé pour un ticket et un log consigne l'événement de validation. [OpenTelemetry metrics](https://opentelemetry.io/docs/concepts/signals/metrics/) décrit compteurs, jauges et histogrammes ; les [histogrammes Prometheus](https://prometheus.io/docs/practices/histograms/) sont une référence pour les distributions de latence. Les [conventions sémantiques GenAI](https://opentelemetry.io/docs/specs/semconv/gen-ai/) peuvent aider à harmoniser les noms, mais vérifiez leur maturité actuelle.

## Mesurez le parcours côté utilisateur

Commencez par un petit ensemble lié à des décisions : latence de bout en bout, taux d'erreurs modèle ou recherche, taux de fallback, proportion de brouillons nécessitant une revue, échecs de validation des sources et coût par brouillon terminé si le coût compte. Pour la latence, utilisez une distribution comme le p95 plutôt qu'une moyenne isolée ; indiquez la période d'observation et le volume de requêtes pertinent. Classez les erreurs en catégories sûres telles que recherche, fournisseur ou validation. Évitez les étiquettes à forte cardinalité comme les identifiants de ticket ou d'utilisateur, les prompts et les titres complets de documents : elles peuvent augmenter les coûts d'exploitation et exposer des informations.

Ne traitez pas une métrique comme un verdict de qualité. Une faible latence ne signifie pas que le guide cité est correct ; une variation du taux de revue peut venir d’un autre type de tickets, d’une documentation modifiée ou d’un nouveau prompt. Pour la qualité des réponses, utilisez une exécution d’évaluation distincte ou un échantillon relu par une personne et respectueux de la vie privée, en indiquant sa période et sa méthode. Les métriques opérationnelles peuvent indiquer quand lancer ce contrôle, mais ne le remplacent pas. Vous pouvez ajouter les outils [Langfuse observability](https://langfuse.com/docs/observability/overview) et [Langfuse evaluation](https://langfuse.com/docs/evaluation/overview), mais gardez les mêmes règles d’accès, de conservation et de caviardage dans les tableaux de bord et les stockages de télémétrie.

## Reliez les alertes à une réponse

Définissez les seuils à partir d'un objectif support convenu, d'une baseline mesurée et du nombre d'observations — pas d'un seuil d'exemple copié dans un tutoriel. Ne déclenchez une alerte que si une personne a une action claire : examiner une hausse des erreurs de recherche, suspendre le déploiement d'un prompt si un contrôle qualité fiable régresse, ou orienter le personnel vers le processus manuel documenté si une dépendance est indisponible. Désignez le responsable de chaque alerte, les éléments à examiner et la façon de désactiver les brouillons sans risque. Commencez par une notification de revue si les données sont trop rares pour un paging.

Vérifiez que les tableaux montrent les tendances sans exposer le contenu des tickets. Un panneau utile peut afficher les nombres par catégorie d'erreur, version du modèle et révision du guide avec des étiquettes respectueuses de la vie privée. Réexaminez les règles après les évolutions du produit : une métrique sans responsable ni réponse est décorative, et une alerte sans action sûre ne crée que du bruit.

## À retenir

- Les métriques agrègent le comportement ; les logs consignent des événements et les traces relient les étapes d'une requête.
- Surveillez les résultats de la tâche ainsi que la latence, les erreurs et le coût.
- Fondez les seuils sur votre objectif et votre baseline, avec un responsable et une action pour chaque alerte.