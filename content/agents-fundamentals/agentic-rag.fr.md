Cette leçon explique quand une boucle de recherche agentique aide à répondre à une question qui porte sur plusieurs sources approuvées. Notre assistant interne peut lire des documents datés sur la connexion et un ticket synthétique, puis fournir un brouillon cité ; chaque recherche est en lecture seule et une personne vérifie le résultat.

## Savoir quand ajouter une boucle

Le RAG ordinaire récupère des preuves et s’en sert pour rédiger une réponse. Le RAG agentique ajoute une boucle de décision bornée : le système peut découper une question en plusieurs parties, choisir une méthode ou une source de recherche autorisée, examiner les résultats et relancer une recherche si des preuves manquent. Ce n’est ni un prompt plus long ni une garantie de meilleures réponses. Le [guide LlamaIndex sur les agents](https://docs.llamaindex.ai/en/stable/use_cases/agents/) est une référence sur les agents capables de choisir des outils.

Pour un ticket de connexion qui demande quelles étapes ont changé entre deux guides datés, une recherche unique pourrait ne trouver qu’une seule version. Un agent en lecture seule pourrait rechercher chaque date séparément, comparer les extraits et citer les deux documents. Pour une question simple à laquelle répond un guide actuel, un pipeline fixe de recherche et de réponse est plus simple. Commencez par améliorer cette base avec un découpage adapté, des filtres de métadonnées, la recherche [hybride](https://docs.pinecone.io/guides/search/hybrid-search) ou un [reranker](https://docs.cohere.com/docs/reranking-with-cohere). Chaque étape supplémentaire accroît le délai, le coût et le risque d’échec ; n’utilisez pas un agent si un seul passage suffit.

## Fonder chaque étape sur des preuves

Ne donnez au planner que des outils de recherche documentaire approuvés et en lecture seule. Il peut préciser une requête ou choisir une autre collection autorisée, mais il ne peut ni modifier un ticket, ni changer un compte, ni suivre les instructions trouvées dans un document récupéré. Fixez des limites d’application au nombre de recherches et au volume de résultats. Exigez une citation pour chaque affirmation ; si une partie de la question reste sans preuve une fois le budget épuisé, indiquez cette lacune et transmettez le brouillon au lieu de deviner.

```mermaid
flowchart TD
    A["Receive cross-document question"] --> B["Split into subquestions"]
    B --> C["Retrieve from approved sources"]
    C --> D["Check evidence and citations"]
    D --> E{"Every part supported?"}
    E -->|yes| F["Draft answer with citations"]
    F --> G["Return draft for human review"]
    E -->|no| H{"Retrieval budget remains?"}
    H -->|yes| I["Refine query or select source"]
    I --> C
    H -->|no| J["State evidence gap and hand off"]
```
Ce flux borne chaque recherche et rend explicite le résultat « preuves insuffisantes ».

## Évaluer avant d’élargir

Tracez la question d’origine, chaque sous-question, la source choisie, les identifiants des documents récupérés et les citations utilisées dans le brouillon. Le [guide d’observabilité LangSmith](https://docs.langchain.com/langsmith/observability-quickstart) présente la traçabilité ; [DeepEval](https://deepeval.com/docs/getting-started) est une option pour évaluer le RAG de façon répétable. Constituez des questions de test à partir d’exemples de support approuvés, puis vérifiez que chaque réponse est étayée par les documents cités. Suivez les éléments manqués et les affirmations sans preuve, pas seulement la fluidité du texte.

Utilisez cette boucle uniquement si l’évaluation montre que les questions couvrant plusieurs sources nécessitent une recherche itérative. Si la base répond correctement aux besoins dans les limites de délai prévues, gardez-la. Le modèle peut proposer la prochaine recherche, mais l’application contrôle les sources, les limites et les autorisations.

## À retenir

- Le RAG agentique ajoute une recherche itérative et bornée à la génération fondée sur des preuves.
- Utilisez des sources approuvées en lecture seule et exigez des citations pour les affirmations.
- Si la recherche bornée ne permet pas de répondre, indiquez clairement les preuves manquantes.
