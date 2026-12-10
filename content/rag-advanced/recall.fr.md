Aidez un assistant support interne à trouver les consignes de connexion pertinentes et datées avant de répondre à une personne. Cette leçon définit précisément le rappel@k du retrieval et montre comment diagnostiquer les preuves manquantes sans confondre rappel et fidélité de la réponse.

## Définir le rappel et son dénominateur

Pour une requête, le rappel@k du retrieval est le nombre d’éléments pertinents dans les *k* premiers résultats divisé par le nombre total d’éléments pertinents pour cette requête dans le corpus annoté. Le dénominateur est l’ensemble complet des éléments pertinents, pas le nombre de résultats renvoyés. Si quatre passages sont annotés pertinents pour un ticket synthétique sur un délai de connexion SSO et que deux apparaissent dans le top cinq, rappel@5 = 2/4 = 0,50. Avec seulement deux passages pertinents dans le corpus, la même liste de résultats aurait un rappel@5 de 2/2 = 1,0. Précisez si l’unité jugée est le chunk ou le document, car trouver un document ne garantit pas d’avoir récupéré le passage nécessaire. Si aucun élément n’est pertinent, le rappel est indéfini ; signalez ces requêtes séparément et évaluez la capacité de l’assistant à s’abstenir.

Créez des annotations pour des questions support représentatives et notez les versions approuvées des documents applicables. Faites la moyenne du rappel par requête lorsque les questions ont des nombres différents d’éléments pertinents ; indiquez le seuil, l’unité jugée et les catégories de requêtes. La [métrique context recall de Ragas](https://docs.ragas.io/en/stable/concepts/metrics/available_metrics/context_recall/) compare le contexte récupéré à une information de référence, tandis que le [contextual recall de DeepEval](https://docs.confident-ai.com/docs/metrics-contextual-recall) peut intégrer un contrôle proche aux tests. Lisez la définition de chaque outil avant de comparer les scores, car les implémentations peuvent utiliser des unités de référence différentes.

## Trouver où les preuves se perdent

Si le bon guide daté est absent, examinez le pipeline documentaire avant d’augmenter la taille du prompt. Les [conseils Azure sur le chunking](https://learn.microsoft.com/en-us/azure/search/vector-search-how-to-chunk-documents) présentent le découpage de taille fixe avec chevauchement et la segmentation selon la structure du document. Gardez ensemble les étapes interdépendantes d’une procédure et préservez les titres utiles et les métadonnées de version. Un chunk qui mélange des sujets sans rapport ou découpe une courte procédure peut rendre les preuves difficiles à retrouver.

Vérifiez ensuite si les requêtes reposent sur des codes d’erreur, noms ou dates exacts. La [recherche hybride Azure](https://learn.microsoft.com/en-us/azure/search/hybrid-search-overview) combine signaux lexicaux et vectoriels, qui peuvent récupérer différemment les termes exacts et les correspondances conceptuelles. Si vous utilisez la recherche approximative des plus proches voisins, comparez ses résultats à une recherche exacte appropriée ou à une configuration privilégiant le rappel sur une petite sélection annotée. La documentation du [kNN Elasticsearch](https://www.elastic.co/guide/en/elasticsearch/reference/current/knn-search.html) et des [paramètres HNSW d’OpenSearch](https://docs.opensearch.org/latest/vector-search/settings/) décrit les réglages de précision et de latence ; leur ajustement dépend de l’index et de la charge.

## Séparer retrieval et génération

Ventilez le rappel par langue, ancienneté du document, filtre de métadonnées et type de question. Comparez les résultats au niveau du document et du chunk, et examinez les identifiants de référence manqués. Trouver le bon guide sans récupérer le paragraphe applicable constitue un échec au niveau du chunk. Retrouver tous les passages annotés ne garantit pas que la réponse les utilisera fidèlement ; vérifiez séparément les affirmations générées dans le contexte effectivement récupéré.

Utilisez un ticket synthétique de connexion, en lecture seule, pour une évaluation reproductible. L’assistant peut présenter le guide approuvé et signaler une incertitude ; une personne autorisée confirme tout changement important de compte ou de configuration. Définissez les critères de release à partir de vos propres cas annotés et de vos besoins de latence, plutôt que de copier des valeurs cibles d’exemple.

## À retenir

- Le rappel@k divise les éléments pertinents trouvés dans le top k par tous les éléments pertinents de la requête.
- Corrigez le chunking, les filtres, la recherche lexicale ou les paramètres ANN si des preuves annotées manquent.
- Un rappel élevé ne prouve pas que la réponse générée est fidèle.
