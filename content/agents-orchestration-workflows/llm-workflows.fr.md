
Utilisez un workflow LLM lorsque le parcours d’une tâche de support est largement connu, même s’il comporte des décisions explicites. Cette leçon distingue un workflow défini par le code d’un agent qui choisit dynamiquement son étape suivante.

## Garder le contrôle explicite

Pour un ticket synthétique de connexion, l’équipe peut définir un parcours prévisible : classifier le problème, rechercher dans la documentation produit datée, rédiger une réponse avec ses sources, la vérifier, puis la transmettre pour revue. Le code contrôle l’ordre et les embranchements bornés ; un modèle fournit le résultat d’une étape sans redessiner le processus en douce. L’article d’Anthropic sur les [agents efficaces](https://www.anthropic.com/engineering/building-effective-agents) décrit cette distinction : les workflows suivent des chemins prédéfinis, tandis que les agents choisissent leurs actions de façon dynamique.

```mermaid
flowchart TD
  A["Read synthetic ticket"] --> B["Classify issue"]
  B --> C{"Enough information?"}
  C -->|No| D["Request staff review"]
  C -->|Yes| E["Retrieve dated documents"]
  E --> F["Draft and check cited reply"]
  F --> G["Return draft to staff"]
```
Ce flux a un ordre fixe et une branche de revue explicite ; il ne modifie aucun compte et n’envoie aucun message.

## Définir les étapes et les branches

Donnez à chaque étape des contrats d’entrée et de sortie stables. Un classifieur peut renvoyer une catégorie d’une liste autorisée ; la recherche, un ensemble borné de passages avec les dates des documents ; la vérification, « étayé », « non étayé » ou « à revoir ». Validez ces sorties avant de suivre une branche. Le [guide Structured Outputs](https://developers.openai.com/api/docs/guides/structured-outputs) et le [guide d’appel de fonctions](https://developers.openai.com/api/docs/guides/function-calling) d’OpenAI présentent des façons de définir des résultats structurés et des opérations contrôlées par l’application. C’est l’application — pas le texte généré — qui choisit la branche.

Prévoyez les échecs normaux comme des états du workflow. Une documentation introuvable mène à la revue, un résultat mal formé à une erreur de validation, et une limite fournisseur à une reprise visible ou à une mise en file selon une politique explicite. Le [guide sur les limites de débit](https://developers.openai.com/api/docs/guides/rate-limits) aide à les considérer comme un comportement attendu. Un checkpoint peut faciliter la reprise d’un processus long, mais n’ajoutez ni persistance ni nouvelle tentative si une fonction simple suffit.

## Choisir entre workflow et agent

Choisissez un workflow si vous pouvez lister les étapes et décisions permises avant l’exécution. Envisagez un agent seulement si ses observations déterminent réellement l’étape permise suivante, et limitez ses outils, ses tours et ses conditions d’arrêt. Un workflow peut contenir une étape agentique sans rendre tout le parcours imprévisible. Gardez les changements conséquents de compte hors de portée du modèle : présentez une proposition et exigez la confirmation d’une personne habilitée dans l’application habituelle.

Point de décision : si le ticket ne précise ni produit ni symptôme, le résultat attendu est la branche de revue — pas un appel modèle supplémentaire qui devine. Cette réponse se vérifie dans la définition du workflow.

## À retenir

- Le workflow garde la séquence et les branches dans le code applicatif.
- Validez les sorties du modèle avant de choisir une branche.
- Réservez l’autonomie agentique aux décisions dynamiques mais bornées.
