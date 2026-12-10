N’utilisez un graphe que si des questions support exigent régulièrement de suivre des relations explicites que le retrieval ordinaire ne retrouve pas. Cette leçon s’appuie sur un ticket synthétique de connexion et des documents produit datés pour montrer ce que le retrieval par graphe apporte et ce qu’il coûte à maintenir.

## Reconnaître un problème relationnel

Supposons que le ticket indique que la connexion bloque après le SSO. Une question sur un seul document, comme « Quel guide daté couvre ce symptôme ? », relève normalement du retrieval de chunks. Une question à plusieurs sauts, comme « Quel guide couvre ce symptôme et quelle procédure approuvée s’applique à la version produit de ce guide ? », peut exiger de relier le symptôme du ticket à un guide, puis le guide à une procédure propre à une version. Un graphe peut rendre ces liens explicites interrogeables ; il ne rend pas vraie une relation qui n’a pas été vérifiée.

Commencez par un jeu d’évaluation annoté. Vérifiez que la réponse manquante est bien due à une relation répartie entre plusieurs sources, et non à un mauvais chunk, un filtre de métadonnées absent, un document périmé ou une erreur de classement. [Microsoft GraphRAG](https://microsoft.github.io/graphrag/) décrit l’extraction d’entités et de relations, les structures de communautés et l’usage du graphe au moment de la requête. Ces étapes ajoutent de la mécanique ; un graphe n’est pas une amélioration générale de la recherche vectorielle.

## Retrouver les chemins et leurs sources

Ne modélisez que les relations étayées par vos documents, par exemple un guide qui couvre un symptôme ou s’applique à une version produit nommée. Conservez des identifiants d’entités stables, les identifiants et dates des sources, ainsi que le passage exact derrière chaque relation extraite. Limitez les types de liens et le nombre de sauts qu’une requête peut suivre, puis classez les passages sources selon la question. Renvoyez passages et citations, et non un chemin considéré comme une vérité incontestable. Si un lien ou sa source manque, l’assistant doit dire qu’il ne peut pas établir la relation.

```mermaid
flowchart TD
  A[Support question] --> B[Identify entities]
  B --> C[Follow approved graph edges]
  C --> D[Fetch source passages]
  D --> E[Rank evidence]
  E --> F[Answer with citations]
  F --> G[Human confirms consequential action]
```
Le flux ci-dessous montre une recherche bornée, du ticket jusqu’aux preuves documentaires citées.

Pour des références d’implémentation, [PropertyGraphIndex de LlamaIndex](https://docs.llamaindex.ai/en/stable/module_guides/indexing/lpg_index_guide/) documente les extracteurs de graphe et les retrievers, tandis que [Neo4j GraphRAG](https://neo4j.com/docs/neo4j-graphrag-python/current/) présente des composants de retrieval par graphe. Validez les relations extraites avec un schéma et gardez leur provenance afin qu’une personne puisse vérifier chaque lien dans sa source. Utilisez des tickets synthétiques et un corpus documentaire en lecture seule ; l’assistant ne doit pas modifier les comptes ni les paramètres de connexion.

## Comparer les preuves au coût de maintenance

L’ingestion du graphe ajoute la résolution d’entités, l’extraction de relations, la gestion des doublons, les permissions et la réindexation lorsque les documents changent. Des liens périmés peuvent induire davantage en erreur qu’un résultat manquant. Mesurez les mêmes résultats de retrieval et de réponse sur les mêmes requêtes, avec et sans expansion par graphe ; notez également la latence et la fréquence à laquelle la réponse utilise des passages issus du graphe. Ne déduisez pas un gain de qualité du simple fait que le parcours a renvoyé plus de nœuds.

Gardez la recherche ordinaire pour les questions à un saut et réservez le parcours borné aux types de requêtes pour lesquels les tests annotés montrent une amélioration reproductible. Si les preuves du graphe ne permettent pas de retrouver des passages pertinents et cités — ou si les coûts de maintenance et de latence dépassent le bénéfice — corrigez plutôt le découpage, les métadonnées ou le classement. Une personne autorisée doit confirmer toute action support importante.

## À retenir

- Le retrieval par graphe aide quand une question exige des liens documentés entre sources, pas seulement davantage de chunks.
- Conservez la provenance, limitez le parcours et comparez la qualité des preuves à une référence sans graphe.
- Gardez l’assistant support en lecture seule et confiez les changements importants à une personne.
