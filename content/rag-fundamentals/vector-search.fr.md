Une personne demande : « Je n’arrive plus à me connecter depuis que j’ai changé de téléphone. » La page actuelle de récupération emploie d’autres mots, et une collection contient trop de pages pour être parcourue une par une. Cette leçon explique comment la recherche vectorielle retrouve des passages sémantiquement proches, le rôle d’un index et les cas où une recherche lexicale ou hybride convient mieux.

## De la requête aux passages candidats

Un modèle d’embedding convertit la question et les morceaux de document en vecteurs. Une métrique de similarité classe ensuite les vecteurs candidats selon leur distance ou leur direction. Cela peut retrouver « récupérer son compte après avoir remplacé son téléphone » pour « j’ai perdu l’accès après avoir changé de téléphone », même sans faire correspondre chaque mot. Le [guide OpenAI sur les embeddings](https://platform.openai.com/docs/guides/embeddings) présente les représentations vectorielles, et la [présentation d’OpenSearch](https://docs.opensearch.org/latest/vector-search/getting-started/vector-search-basics/) explique leur rôle en recherche sémantique.

Un **index** vectoriel est une structure de données qui aide à chercher dans une collection sans comparer tous les vecteurs par un simple parcours complet. Les méthodes de plus proches voisins approximatifs (ANN) échangent une part d’exactitude contre une recherche plus rapide de candidats ; les résultats restent à examiner. [FAISS](https://faiss.ai/) fournit des bibliothèques pour construire et parcourir des index vectoriels. Un index trouve des candidats ; il ne décide pas si une politique fait autorité ni si la réponse est sûre.

```mermaid
flowchart LR
    A[Question text] --> B[Embed query]
    B --> C[Apply access and date filters]
    C --> D[Search allowed vectors with chosen metric]
    D --> E[Rank nearest passages]
    E --> F[Inspect source and provenance]
    F --> G[Grounded answer or human review]
```
Ce schéma montre une requête de l’embedding à la vérification des preuves ; les filtres doivent limiter les passages que la personne a le droit de récupérer.

Les systèmes peuvent appliquer les filtres et les optimisations ANN dans différents ordres, mais le périmètre d’accès doit faire partie de la récupération, et non être une option ajoutée après coup. Pour l’assistant de connexion interne, limitez la recherche aux pages d’aide actuelles et autorisées avant de transmettre des candidats au modèle. Gardez le ticket synthétique en lecture seule et demandez à une personne de confirmer les changements importants au compte.

## La recherche vectorielle n’est pas tout le RAG

La génération augmentée par récupération (RAG) utilise la recherche pour sélectionner des passages avant que le modèle rédige une réponse. Les limites des chunks, les dates, les étiquettes de source et les permissions influencent les résultats. Un passage sémantiquement proche peut tout de même être périmé, incomplet ou concerner le changement d’un numéro dans l’annuaire plutôt que la récupération d’un accès. Conservez la provenance et vérifiez que le texte récupéré étaye réellement la réponse. Sinon, l’assistant devrait demander une précision ou dire que les documents disponibles ne répondent pas.

## Quand préférer la recherche lexicale

La recherche vectorielle est utile lorsque la formulation change mais que l’intention reste proche. Pour des identifiants de ticket exacts (`SUP-2048`), des codes de politique, des citations ou des chaînes de version, la recherche lexicale peut être plus fiable parce que le terme littéral compte. Une recherche hybride peut combiner correspondances exactes et candidats sémantiques. Pour une petite collection stable, une recherche simple par mots-clés peut suffire et être plus facile à examiner ; choisissez un index vectoriel si retrouver les paraphrases répond à un vrai besoin, pas simplement parce que le corpus contient du texte.

Testez un ensemble représentatif : paraphrases, identifiants exacts et demandes ambiguës. Vérifiez que la source datée attendue apparaît et que les pages restreintes ou périmées restent exclues. La similarité classe les candidats ; elle n’établit ni vérité, ni permission, ni exhaustivité.

## À retenir

- La recherche vectorielle classe les passages par similarité ; un index aide à trouver les candidats efficacement.
- Appliquez les filtres d’accès et d’actualité pendant la récupération, puis vérifiez la provenance.
- Utilisez la recherche lexicale pour les termes exacts et envisagez l’hybride lorsque les deux types de correspondance comptent.
