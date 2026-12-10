L’assistant de support dispose de guides de connexion datés, d’un ticket synthétique consultable en lecture seule et d’une règle : une personne confirme les changements importants au compte. Où stocker les vecteurs consultables et les informations documentaires ? Cette leçon explique le rôle d’une base vectorielle, les cas où elle est utile et ceux où une base existante ou une recherche plus simple suffit.

## Ce que contient le stockage

Un modèle d’embedding transforme chaque morceau de texte sélectionné en vecteur. Le système de récupération doit associer ce vecteur à un identifiant stable et à des métadonnées utiles : document, langue, date et périmètre d’accès, par exemple. Une base vectorielle stocke ou indexe les vecteurs et permet la recherche de plus proches voisins ; les produits conservent souvent aussi des champs de contenu et, selon leur configuration, le texte ou sa référence. Le [guide OpenAI sur les embeddings](https://platform.openai.com/docs/guides/embeddings) présente les vecteurs ; le [guide de filtrage Qdrant](https://qdrant.tech/documentation/concepts/filtering/) montre pourquoi les métadonnées font partie de la récupération et ne sont pas décoratives.

Pour l’assistant de support, l’enregistrement doit permettre de retrouver le passage approuvé sur la récupération, de savoir s’il est actuel et de conserver sa source. Un vecteur sans lien fiable vers le document rend le résultat difficile à examiner. La mise à jour ou la suppression d’une source doit également modifier l’enregistrement consultable ; sinon une consigne périmée peut rester candidate.

## Choisir la solution la plus simple adaptée

Si l’organisation utilise déjà PostgreSQL et que la charge de récupération est modeste, [pgvector](https://github.com/pgvector/pgvector) permet de garder les vecteurs près des enregistrements relationnels. Le SQL courant peut réunir identifiant, version et autres métadonnées ; la [documentation PostgreSQL sur l’indexation JSONB](https://www.postgresql.org/docs/current/datatype-json.html#JSON-INDEXING) explique comment indexer des métadonnées structurées. Cela peut réduire le nombre de systèmes à exploiter, mais ne dispense pas de mesurer la qualité de récupération ni de gérer l’index et les mises à jour.

Un service vectoriel dédié peut convenir si la recherche vectorielle, le filtrage, le volume d’écriture ou l’isolation opérationnelle requièrent leur propre capacité et leurs propres processus. Comparez les besoins réels au lieu de supposer qu’un produit est meilleur que les autres : [Qdrant](https://qdrant.tech/documentation/concepts/filtering/), [Weaviate](https://weaviate.io/developers/weaviate/search/filters) et [Pinecone](https://docs.pinecone.io/guides/index-data/indexing-overview) documentent différentes façons de gérer la récupération et les métadonnées. Un petit prototype peut utiliser un index en mémoire ; pour une petite collection d’étiquettes exactes ou de numéros de ticket, une base relationnelle ou un index lexical peut suffire. Une base vectorielle fournit du stockage et de la recherche, pas tout le système RAG.

## Garder les filtres et les mises à jour corrects

Des métadonnées comme la langue et la date du document aident à réduire les candidats, mais le contrôle d’accès est une frontière de sécurité. Limitez les résultats aux enregistrements que la personne actuelle est autorisée à voir avant que leur contenu n’atteigne le modèle ; ne comptez pas sur un prompt demandant au modèle d’ignorer les résultats restreints. Testez aussi les mises à jour et les suppressions : une révision du guide doit remplacer ou supplanter l’ancienne version de façon prévisible, tout en conservant la provenance nécessaire à la vérification.

Le modèle ne doit recevoir que des passages actuels et autorisés, ainsi qu’un ticket synthétique en lecture seule si nécessaire. Il peut expliquer les consignes, mais une personne confirme le changement de compte. Si les embeddings doivent être recalculés après une modification de modèle ou de source, planifiez cette ingestion et vérifiez les [limites de débit](https://platform.openai.com/docs/guides/rate-limits) du fournisseur ; ne supposez pas que la base actualise les vecteurs toute seule.

## À retenir

- Une base vectorielle stocke ou indexe des vecteurs pour la recherche ; ce n’est pas toute la chaîne RAG.
- Commencez par l’infrastructure que vous savez exploiter, si elle répond aux besoins de filtre, de mise à jour et de recherche.
- Vérifiez les permissions, les dates, les sources et les suppressions avant d’ancrer les réponses.
