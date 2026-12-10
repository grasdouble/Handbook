N’utilisez plusieurs représentations que si les tests montrent que le retrieval ordinaire rate régulièrement un passage précis et utile parce que la requête et le document expriment la même idée différemment. Cette leçon suit un assistant support en lecture seule qui recherche des guides de connexion datés et distingue deux conceptions souvent regroupées sous « RAG multi-vecteurs ».

## Distinguer les deux conceptions

Le retrieval à interaction tardive, illustré par [ColBERT](https://github.com/stanford-futuredata/ColBERT), conserve des vecteurs au niveau des tokens pour un passage et met en correspondance les représentations de la requête et du passage avec plus de finesse qu’un seul vecteur agrégé. Il peut préserver des correspondances locales exactes, mais demande davantage de stockage ainsi qu’un chemin de scoring et de serving spécialisé. [ColBERTv2](https://aclanthology.org/2022.naacl-main.272/) rapporte une réduction de 6 à 10 fois de l’empreinte par rapport à son prédécesseur ; cette comparaison propre à l’article ne garantit pas que chaque déploiement sera compact ou rapide. Le [guide ColBERT de Qdrant](https://qdrant.tech/documentation/fastembed/fastembed-colbert/) présente l’interaction tardive après une première sélection de candidats.

L’indexation multi-représentation au niveau applicatif est différente : elle indexe plusieurs représentations enfants d’un parent, comme le passage d’origine, un court résumé ou des questions synthétiques. Une requête peut correspondre à un enfant alors qu’elle manque l’embedding du passage. Cette méthode peut améliorer la couverture des candidats en cas d’écart de formulation, mais des représentations supplémentaires peuvent aussi attirer des résultats trompeurs. Elles aident au retrieval, mais ne sont pas des preuves : récupérez et affichez le passage source daté avant de générer une réponse.

```mermaid
flowchart LR
    A[Source document] --> B[Split into passages]
    B --> C[Passage vector]
    B --> D[Summary vector]
    B --> E[Question vector]
    C --> F[Search representations]
    D --> F
    E --> F
    F --> G[Group hits by parent]
    G --> H[Fetch source passages]
    H --> I[Rank evidence]
```
Le schéma montre le parcours parent-enfants d’une indexation multi-représentation au niveau applicatif.

## Préserver la source et mesurer le compromis

Chaque hit enfant doit pointer vers un identifiant parent stable, un type de représentation et un emplacement source. Regroupez les hits dupliqués d’un parent, sans supposer que le meilleur hit enfant rend tout le parent pertinent. Récupérez le passage source exact — avec juste assez de contexte voisin pour l’interpréter — puis reclassez ces preuves selon la question support. Par exemple, un ticket synthétique indiquant « la connexion bloque après le SSO » peut correspondre à une question générée sur la « connexion fédérée » ; l’assistant doit répondre à partir du vrai guide daté, et non de la question générée.

Comparez cette méthode à une référence mono-vecteur sur les mêmes requêtes annotées. Cherchez une hausse des passages pertinents récupérés et des réponses étayées, tout en suivant la latence, le stockage, les doublons parent et les hits enfants écartés lors du regroupement. La documentation sur les [multivecteurs Qdrant](https://qdrant.tech/documentation/concepts/vectors/#multivectors) et les embeddings de [Vespa](https://docs.vespa.ai/en/embedding.html) décrit les considérations de stockage et de serving. Si corriger les limites de chunks, les filtres de métadonnées, le retrieval hybride ou le reranking résout le manque, préférez ces changements plus simples. Ajoutez des représentations seulement si le gain de couverture mesuré justifie le coût d’indexation et de revue. Gardez la recherche en lecture seule ; une personne confirme les changements importants.

## À retenir

- L’interaction tardive au niveau des tokens et les représentations enfants multiples sont deux conceptions différentes.
- Les identifiants parents doivent mener aux passages sources ; résumés et questions générés ne sont pas des preuves.
- N’ajoutez des vecteurs que si des tests représentatifs montrent un gain utile face à un retrieval plus simple.
