La recherche dense comprend une paraphrase, mais peut rater le code exact `AUTH-17` dans un ticket support synthétique sur la connexion. Dans cette leçon, vous apprendrez à ajouter une recherche par mots-clés uniquement si l’évaluation révèle une lacune d’exact match que la recherche vectorielle et le nettoyage des sources n’expliquent pas.

## Diagnostiquez avant de combiner les signaux

Examinez d’abord la requête en échec, le guide daté, son texte nettoyé, les filtres de métadonnées et les alias. Un code absent du passage indexé ne sera pas récupéré en changeant la méthode de classement. Si le code est bien présent, mais que la recherche dense le rate, la recherche lexicale peut compléter la similarité sémantique : BM25 aide pour les identifiants, les termes rares et les formulations exactes, tandis que la recherche dense peut trouver une paraphrase. Consultez la documentation sur la [similarité BM25](https://www.elastic.co/guide/en/elasticsearch/reference/current/index-modules-similarity.html), la [recherche hybride Pinecone](https://docs.pinecone.io/guides/search/hybrid-search) et la [recherche hybride Weaviate](https://docs.weaviate.io/weaviate/search/hybrid).

Appliquez les mêmes filtres de langue, produit, date et accès aux deux branches avant de combiner leurs résultats. Ne transmettez pas un passage interne à la fusion en comptant sur une étape ultérieure pour sécuriser le traitement. Les scores denses et lexicaux ont souvent des échelles différentes : en faire la moyenne suppose une comparabilité qui peut ne pas exister. La fusion réciproque des rangs (RRF) combine plutôt les positions : pour chaque candidat, additionnez une contribution liée à son rang dans chaque liste, avec une constante de rang choisie de façon cohérente dans l’implémentation. Cette méthode évite de comparer directement les échelles de scores, mais ne garantit pas une liste fusionnée correcte. Conservez l’identité de chaque source pour réunir les apparitions du même chunk.
La [documentation RRF](https://www.elastic.co/guide/en/elasticsearch/reference/current/rrf.html) décrit la fusion de rangs. Appliquez les contraintes d’accès avec les [filtres de métadonnées Pinecone](https://docs.pinecone.io/guides/search/filter-by-metadata) ou les [filtres Weaviate](https://docs.weaviate.io/weaviate/search/filters) pris en charge par votre store.

```mermaid
flowchart LR
  A[Support query] --> B[Dense retrieval]
  A --> C[BM25 retrieval]
  B --> D[RRF rank fusion]
  C --> D
  D --> E[Candidate list]
  E --> F[Optional reranking]
```
Ce flux sépare la génération des candidats du reranking, qui intervient éventuellement ensuite.

## Évaluez les lacunes d’exact match

Utilisez des tickets synthétiques en lecture seule pour deux types de requête : l’une pose naturellement une question sur une procédure de connexion, l’autre inclut un code connu du guide daté. Comparez les résultats d’une recherche dense seule aux candidats fusionnés. Vérifiez si chaque passage source attendu entre dans la liste, si les deux branches appliquent le même filtre d’accès et si la fusion évite de remplir la liste de chunks en double. Ne concluez pas à une amélioration à partir d’un seul exemple ; utilisez un petit jeu représentatif et examinez aussi les échecs.

Choisissez le nombre de candidats et les réglages RRF selon le rappel, la latence et le budget de contexte réellement observés, plutôt que de recopier un `topK` fixe. Une liste plus large peut faire apparaître des passages pertinents, mais coûte du temps et peut alourdir le travail de reranking. Si le bon guide n’apparaît dans aucune branche, corrigez d’abord l’extraction, l’indexation, les métadonnées ou les alias de requête. S’il apparaît mais se classe trop bas, envisagez la fusion ou l’étape de reranking distincte. Préservez les filtres avant la fusion, dédupliquez à partir de l’identité des chunks plutôt que de leur seule ressemblance textuelle, et gardez une liste finale assez courte pour être examinée. Une personne confirme toute modification conséquente : un résultat de recherche est une preuve, pas une autorisation.

## À retenir
- Ajoutez les mots-clés pour des ratés d’exact match constatés, pas par défaut.
- Filtrez l’accès avant la fusion et combinez les rangs plutôt que des scores bruts incomparables.
- Réglez la profondeur des candidats sur l’évaluation ; la fusion ne trouve pas un contenu absent des deux branches.
