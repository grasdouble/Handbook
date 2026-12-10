À la fin de cette leçon, vous devriez pouvoir distinguer les décisions cachées dans un « preset » de génération. Un assistant de support peut devoir fournir un résumé de deux phrases et une prochaine étape proposée pour chaque ticket. Il lui faut un format de sortie, assez de place pour terminer, une règle d’arrêt et, seulement si nécessaire, un choix sur la sélection du token suivant. Ces réglages ne résolvent pas le même problème.

## Définissez les exigences de la sortie

Commencez par le contrat. Si un système en aval attend des champs comme `summary` et `next_step`, utilisez une fonction de sortie structurée ou un schéma pris en charge, puis validez le résultat. Une séquence d’arrêt peut terminer la génération quand un marqueur apparaît ; elle ne garantit ni un JSON valide, ni des champs complets, ni une réponse correcte. Gardez les contrôles de politique et de sécurité séparés des réglages de décodage.

Fixez ensuite une limite de tokens de sortie qui laisse assez de place à la réponse attendue. Une limite borne la longueur et le coût, mais une valeur trop basse peut couper une réponse utile. Les fournisseurs nomment ce champ différemment — par exemple `max_output_tokens` ou `max_tokens` — et peuvent limiter ou compter la sortie de façons différentes. Consultez la documentation de l’API pour le modèle et le format de requête concernés.

Ce n’est qu’ensuite qu’il faut envisager l’échantillonnage. La température change la concentration globale des choix de tokens. Top-p conserve un ensemble de candidats défini par la masse de probabilité, tandis que top-k borne cet ensemble par son nombre d’éléments. Ce sont des moyens complémentaires de façonner les choix disponibles, pas trois noms pour un seul curseur de « créativité ». La plupart des workflows devraient commencer avec le comportement d’échantillonnage par défaut du fournisseur, puis ne modifier qu’un réglage pris en charge si un problème répétable le justifie. Les guides [température](https://platform.openai.com/docs/api-reference/parameter-details), [top-p](https://platform.openai.com/docs/api-reference/parameter-details) et [génération Transformers](https://huggingface.co/docs/transformers/main/en/generation_strategies) décrivent ces réglages dans leurs API respectives.

## Diagnostiquez l’échec avant de régler

Pour l’assistant de support, un résumé coupé invite d’abord à vérifier la limite de sortie ou la règle d’arrêt. Une structure invalide appelle un schéma et un validateur, pas un échantillonneur plus strict. Une prochaine étape erronée ou non étayée renvoie aux faits sources, aux consignes ou aux contrôles de l’application. Si la réponse est valide et fondée mais varie plus que l’usage ne le permet, testez alors un réglage d’échantillonnage.

```mermaid
flowchart TD
  A[Nommer l’échec] --> B{Qu’est-ce qui a échoué ?}
  B -->|Réponse coupée| C[Vérifier la limite et la règle d’arrêt]
  B -->|Structure incorrecte| D[Utiliser un schéma et valider]
  B -->|Affirmation non étayée| E[Vérifier les sources et les consignes]
  B -->|Variation indésirable| F[Tester un seul réglage d’échantillonnage]
```
Ce schéma distingue les problèmes de format, de longueur, de preuves et d’échantillonnage avant de modifier un réglage.

Les noms, plages, valeurs par défaut et modèles compatibles varient selon le fournisseur ; [OpenAI Responses](https://platform.openai.com/docs/api-reference/responses/create), [Anthropic Messages](https://docs.anthropic.com/en/api/messages) et [Google GenerationConfig](https://ai.google.dev/api/generate-content#v1beta.GenerationConfig) décrivent leurs interfaces respectives. Après un changement de modèle, vérifiez à nouveau la compatibilité au lieu de reprendre un preset sur la seule base de son nom.

## À retenir

- Le format, la longueur, l’arrêt et l’échantillonnage sont des décisions distinctes : associez chaque réglage à son problème.
- Un marqueur d’arrêt ne valide pas un schéma, et une limite de tokens peut couper la réponse.
- Commencez par les valeurs documentées pour le modèle, changez un réglage pris en charge et évaluez le résultat.
