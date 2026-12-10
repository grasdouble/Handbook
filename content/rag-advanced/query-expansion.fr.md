N’utilisez l’expansion de requête que si l’évaluation montre que la formulation du personnel masque régulièrement un passage support pertinent au retrieval. Cette leçon suit un ticket synthétique de connexion, en lecture seule, et explique comment des reformulations peuvent ajouter des candidats sans devenir des preuves.

## Confirmer un écart de formulation

Imaginez qu’une personne demande « Pourquoi la connexion bloque après le SSO ? » alors qu’un guide produit daté parle d’un « délai d’expiration de la connexion fédérée ». Vérifiez d’abord si le guide est absent des résultats candidats ou s’il est simplement mal classé. L’expansion peut aider si d’autres formulations font entrer un passage manqué dans l’ensemble candidat ; elle ne corrige pas à elle seule un mauvais classement. Comparez les mêmes requêtes annotées avant et après chaque changement.

Commencez par une reformulation qui préserve le symptôme, la version produit et tout code d’erreur exact. Si les preuves révèlent encore un décalage de vocabulaire, essayez un petit nombre de variantes distinctes et fusionnez leurs listes par rang. La [réécriture de requête Azure](https://learn.microsoft.com/en-us/azure/search/semantic-how-to-query-rewrite) et le [livre de recettes de transformations de requêtes LlamaIndex](https://docs.llamaindex.ai/en/stable/examples/query_transformations/query_transform_cookbook/) présentent les approches par réécriture et multi-requêtes. Une fusion par rang comme le [reciprocal rank fusion d’Elastic](https://www.elastic.co/docs/reference/elasticsearch/rest-apis/reciprocal-rank-fusion) évite de considérer les scores de recherches distinctes comme directement comparables.

## Ajouter une expansion plus forte avec prudence

HyDE demande à un modèle de rédiger un passage hypothétique proche d’une réponse, puis utilise ce texte pour rechercher ; [l’article](https://arxiv.org/abs/2212.10496) étudie cette approche. Query2doc utilise de même du texte pseudo-documentaire pour développer une requête ([article](https://arxiv.org/abs/2303.07678)). Ces méthodes peuvent aider lorsque les mots de l’utilisateur diffèrent fortement du corpus support, mais le texte généré peut introduire des suppositions ou des sujets voisins. Utilisez-le uniquement comme amorce de retrieval. L’assistant doit répondre à partir du vrai passage source daté, et non de la réponse hypothétique ou de la requête générée.

Limitez le nombre de variantes et de résultats candidats, éliminez les requêtes et passages source répétés, et examinez quelle variante a trouvé chaque passage pertinent. Chaque requête supplémentaire ajoute du travail de recherche et peut ajouter du bruit ou de la latence. Gardez l’exemple de ticket synthétique ; n’envoyez pas de tickets bruts, de données de compte ou de secrets à un modèle d’expansion. Si un environnement approuvé traite de vrais tickets, respectez ses règles de gestion des données. L’expansion ne doit jamais déclencher une modification de connexion ni une autre action importante.

## Décider si l’étape supplémentaire reste

Évaluez le rappel au même seuil, la précision de la liste fusionnée, la fidélité de la réponse et la latence par rapport à la référence sans expansion. Vérifiez que le gain vient de passages source pertinents auparavant manqués, et non d’un plus grand nombre de candidats inutiles ou dupliqués. Si le guide pertinent figurait déjà parmi les candidats, améliorez le classement ; s’il reste absent après quelques reformulations distinctes, examinez le découpage, les métadonnées, la couverture linguistique ou l’index. Ne gardez que l’expansion la plus légère qui apporte un gain utile et reproductible, et faites confirmer toute action support importante par une personne autorisée.

## À retenir

- Développez une requête pour combler un écart de formulation démontré, pas pour masquer un problème de classement ou d’indexation.
- Les reformulations et passages hypothétiques sont des entrées de recherche, jamais des preuves support faisant autorité.
- Comparez qualité du retrieval fusionné et latence à une référence avant de garder l’expansion.
