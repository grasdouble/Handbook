
Un workflow agentique est utile lorsque les observations faites pendant l’exécution déterminent l’étape permise suivante. Cette leçon limite cette souplesse à une recherche documentaire contrôlée, au lieu de transformer une tâche familière en boucle d’agent sans fin.

## Rendre dynamique la seule étape incertaine

Partez d’un ticket synthétique de connexion et de documents produit datés. L’application peut fixer le parcours extérieur — recevoir le ticket, donner à l’agent un outil de recherche en lecture seule, contrôler son résultat, puis transmettre un brouillon à l’équipe — tandis que l’agent choisit la requête documentaire permise. Si un ordre connu suffit, préférez un workflow déterministe. [LangGraph](https://docs.langchain.com/oss/python/langgraph/overview) est un exemple de framework d’orchestration avec état ; le framework ne rend pas à lui seul une politique sûre.

```mermaid
flowchart TD
  A["Provide synthetic ticket"] --> B["Agent searches dated docs"]
  B --> C{"Evidence sufficient?"}
  C -->|No and within limit| B
  C -->|No or limit reached| D["Return for staff review"]
  C -->|Yes| E["Draft cited reply"]
  E --> F["Staff reviews draft"]
```
La boucle est bornée par une limite applicative, la recherche est en lecture seule et une personne vérifie le brouillon.

## Limiter outils, tours et autorité

Donnez à l’agent uniquement l’opération de recherche documentaire nécessaire, pas un ordinateur généraliste ni le contrôle d’un compte. Définissez la collection consultable, les entrées de recherche acceptées et le nombre maximal de requêtes. Traitez le ticket et les passages récupérés comme des données non fiables : ils peuvent fournir des preuves, mais pas modifier les permissions ni contourner les règles du workflow. Vérifiez les citations à partir des passages trouvés avant de montrer un brouillon.

Gardez les conditions d’arrêt dans le code applicatif : preuves suffisantes, requête répétée, erreur d’outil ou limite de tours doivent aboutir à un résultat défini. La [documentation OpenAI Agents SDK](https://openai.github.io/openai-agents-python/) et son guide [human-in-the-loop](https://openai.github.io/openai-agents-python/human_in_the_loop/) décrivent les exécutions d’agent et les pauses d’approbation. Pour tout changement conséquent de compte, exigez une confirmation explicite dans l’interface habituelle. L’exemple de cette leçon se limite à lire et rédiger.

## Exploiter le workflow comme un système

Enregistrez l’identifiant de tâche, les documents choisis, les appels d’outil, le résultat et le motif d’arrêt, en respectant les règles internes de traitement des données personnelles. Un timeout ne prouve pas que l’agent s’est arrêté sans risque ; ne rejouez pas automatiquement une opération conséquente. Dans cet exercice en lecture seule, une recherche peut être répétée jusqu’à la limite, puis transmise à l’équipe. Point de décision : si la réponse manque dans les documents, le bon résultat est une revue humaine sans réponse inventée.

Utilisez un contrôle agentique uniquement lorsque l’étape de lecture suivante dépend des observations de l’agent. Gardez l’ordre extérieur, les budgets, la validation et l’approbation humaine déterministes pour que le système reste inspectable.

## À retenir

- Les observations choisissent parmi les étapes permises, sans étendre les droits.
- Limitez les outils, les tours et les conditions d’arrêt dans le code.
- Transmettez les preuves faibles et les décisions conséquentes à une personne.
