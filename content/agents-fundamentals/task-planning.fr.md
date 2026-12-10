Cette leçon montre comment transformer une demande de support large en une séquence courte et vérifiable. L’assistant peut examiner des documents datés sur la connexion et un ticket synthétique, puis rédiger une réponse citée ; le plan ne l’autorise jamais à modifier un compte.

## Rendre l’objectif exécutable

Planifier consiste à décomposer un objectif en sous-tâches avec leurs dépendances et leurs critères de fin avant l’exécution. Ce n’est pas un paragraphe qui promet de « résoudre la connexion ». Pour notre exemple, le plan peut relever le symptôme du ticket, trouver le guide daté pertinent, comparer les deux, puis rédiger une réponse qui cite sa source. Chaque tâche précise les preuves nécessaires, le résultat qui marque sa fin et l’outil en lecture seule qu’elle peut utiliser.

Représentez les dépendances sous forme de graphe orienté : une tâche ne commence qu’une fois ses prérequis terminés. Vérifiez que les identifiants sont uniques, que les dépendances existent, que le graphe ne contient aucun cycle, que chaque tâche a un critère de fin et que le budget total respecte la limite fixée par l’application. Un plan est un contrôle d’admission, pas une autorisation : l’exécuteur vérifie encore la liste d’outils et les droits de la personne du support pour chaque lecture. Le [papier ReAct](https://arxiv.org/abs/2210.03629) ancre raisonnement et action dans un objectif ; le [guide OpenAI Agents](https://platform.openai.com/docs/guides/agents) présente des primitives d’exécution.

## Exécuter une étape bornée à la fois

L’orchestrateur sélectionne une sous-tâche prête, exécute uniquement sa lecture autorisée et associe le résultat à cette tâche. Il vérifie ensuite le critère de fin avant de poursuivre. Si le guide est introuvable ou si le ticket est ambigu, mettez le run en pause et révisez le plan ou transmettez-le ; ne considérez pas silencieusement une étape inachevée comme terminée. Conservez des preuves concises et des identifiants de documents au lieu de recopier une transcription sans limite à chaque étape. [LangGraph](https://langchain-ai.github.io/langgraph/) est une référence pour représenter nœuds, arêtes et checkpoints.

```mermaid
flowchart TD
    A["Receive support question"] --> B["Decompose into subtasks"]
    B --> C["Build dependency graph"]
    C --> D["Validate scope and budgets"]
    D --> E["Run a permitted read"]
    E --> F{"Completion evidence present?"}
    F -->|yes| G{"More ready tasks?"}
    G -->|yes| E
    G -->|no| H{"Cited draft supported?"}
    H -->|yes| I["Return draft for human review"]
    H -->|no| J["Pause for human review"]
    F -->|no| J
    J --> K{"Replanning requested?"}
    K -->|yes| B
    K -->|no| L["Stop and hand off"]
```
Ce flux montre la planification, les lectures bornées, la vérification des preuves et la revue avant toute modification importante.

## Vérifier le plan avec un résultat concret

Avant le premier appel d’outil, demandez à une personne de vérifier que chaque étape sert l’objectif annoncé, possède un critère de fin vérifiable et ne demande pas plus d’accès que l’assistant n’en a. Exercice utile : retirez l’étape de recherche documentaire. Le plan restant ne peut plus étayer une réponse citée ; le critère de fin doit donc échouer et le brouillon ne doit pas être présenté comme fondé sur des preuves.

Replanifiez seulement si les preuves changent la tâche, par exemple si un prérequis manque ou si des consignes datées se contredisent. Si l’objectif s’élargit sans cesse, réduisez son périmètre ou découpez-le. Le modèle peut proposer un plan, mais l’application le valide, maîtrise les budgets et décide si l’exécution peut continuer.

## À retenir

- Un plan est un graphe validé de tâches, de dépendances et de critères de fin.
- Exécutez uniquement les sous-tâches prêtes, avec les droits en lecture seule et les budgets existants.
- Une preuve manquante impose une pause ou un transfert, pas une fin inventée.
