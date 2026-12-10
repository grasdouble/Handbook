
Le routage de modèles choisit le modèle qui traite une tâche ; il ne décide pas du workflow et n’accorde aucun droit supplémentaire à un agent. Cette leçon route un ticket synthétique de connexion dans un processus de support documenté et vérifiable.

## Router selon la tâche, pas selon une supposition

Commencez par identifier la tâche avec des règles applicatives ou une étiquette validée : classification courte, extraction structurée ou rédaction fondée sur des preuves. Associez ensuite cette tâche à un alias de modèle adapté à la qualité, la latence et au coût évalués. Le [guide des modèles OpenAI](https://platform.openai.com/docs/models) décrit leurs différences, mais aucun choix n’est universellement optimal. Gardez la politique de routage hors du prompt afin que le modèle ne choisisse ni ses permissions ni un modèle plus coûteux en douce.

## Écrire la politique avant le trafic

Par exemple, utilisez un modèle moins coûteux pour classer un ticket dans une catégorie de connexion connue, et un modèle plus capable pour rédiger à partir de plusieurs documents datés uniquement si les évaluations montrent que l’option plus légère ne suffit pas. Ce sont des exemples de politique, pas des performances mesurées. Pour chaque route, précisez la tâche, l’alias primaire, le fallback autorisé, les contrôles de qualité, l’objectif de latence et la limite de dépenses. Ne reprenez pas les chiffres illustratifs d’un tutoriel comme des faits de production ; mesurez-les sur des exemples représentatifs et approuvés.

```mermaid
flowchart TD
  A["Receive synthetic ticket"] --> B["Choose task class"]
  B -->|Classification| C["Select classification alias"]
  B -->|Grounded draft| D["Select drafting alias"]
  C --> E["Validate output"]
  D --> E
  E -->|Valid| F["Return draft for staff review"]
  E -->|Invalid| G["Stop or use approved fallback"]
```
L’application sélectionne la route avant l’appel et valide le résultat avant la revue.

## Rendre le fallback visible

Un fallback répond à une condition définie, comme l’indisponibilité du modèle primaire ; il ne permet pas de contourner la validation des sorties. Précisez les alias autorisés, les erreurs qui déclenchent un fallback et le comportement du workflow si toutes les options échouent. Un échec de qualité devrait généralement déclencher une revue plutôt qu’un passage discret à un modèle plus puissant. Le [guide de fiabilité LiteLLM](https://docs.litellm.ai/docs/proxy/reliability) documente les fallbacks ordonnés ; son [guide de répartition de charge](https://docs.litellm.ai/docs/proxy/load_balancing) couvre le routage des déploiements. Le transport exécute la politique ; les responsables de l’application la définissent.

## Évaluer les routes dans le temps

Constituez un petit jeu d’évaluation approuvé, avec des tickets synthétiques et des documents datés. Vérifiez la justesse des catégories, la présence des affirmations citées dans les sources et le comportement en l’absence de preuves ou devant des résultats invalides. Le [guide OpenAI sur les évaluations](https://developers.openai.com/api/docs/guides/evals) explique pourquoi elles comptent lors d’un changement de modèle. Comparez les routes sur les mêmes tâches et consignez des résultats réels avant de modifier les alias ou les budgets. Un taux de fallback, un score qualité ou un plafond de coût ne sont utiles qu’avec un dénominateur et une période définis ; ne présentez jamais une estimation comme une observation.

Point de décision : si le ticket ne nécessite qu’une catégorie, choisissez la route de classification ; s’il faut un brouillon sourcé, appliquez la politique de rédaction et gardez la revue humaine. Le choix de route n’autorise ni l’envoi d’une réponse ni la modification d’un compte.

## À retenir

- Choisissez le modèle selon une politique de tâche, pas selon sa préférence générée.
- Définissez les conditions de fallback et validez chaque résultat.
- Évaluez sur des données représentatives et qualifiez honnêtement les mesures.
