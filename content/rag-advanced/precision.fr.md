Aidez un assistant support interne à renvoyer un petit ensemble utile de documents de connexion datés, au lieu de noyer sa réponse sous des passages hors sujet. Cette leçon définit la précision@k du retrieval, explique son dénominateur et montre comment améliorer le classement sans confondre pertinence et fidélité de la réponse.

## Définir la précision à un seuil

La précision@k du retrieval est le nombre de résultats pertinents parmi les *k* premiers divisé par *k*, lorsque la liste contient *k* éléments. Si les cinq premiers contiennent deux passages pertinents pour un ticket synthétique sur les délais de connexion SSO, précision@5 = 2/5 = 0,40. Le dénominateur est le nombre de positions renvoyées, pas le nombre de passages pertinents dans le corpus. Si moins de *k* résultats sont renvoyés, indiquez comment l’évaluation traite les positions non remplies et appliquez la même règle partout.

Choisissez l’unité jugée avant le calcul : chunks, documents ou autre élément défini. Annotez la pertinence par rapport au ticket et à la question support applicable, et pas seulement selon la présence du mot « connexion ». Indiquez le seuil et calculez la moyenne par requête lorsque vous comparez des questions variées. Ne confondez pas une métrique sensible à l’ordre, comme la [context precision de Ragas](https://docs.ragas.io/en/stable/concepts/metrics/available_metrics/context_precision/), avec la précision@k simple : son calcul tient aussi compte de l’ordre des éléments pertinents.

## Améliorer la liste de candidats

Commencez par limiter le retrieval aux documents que la personne a le droit de consulter, à la bonne langue et aux types de documents utiles. La documentation des [filtres de métadonnées Pinecone](https://docs.pinecone.io/guides/search/filter-by-metadata) explique comment réduire l’ensemble recherché au moment de la requête. Un filtre évite la concurrence de contenus sans rapport, mais ne prouve pas à lui seul que les passages restants sont pertinents ou actuels.

Lorsque le personnel emploie des codes d’erreur ou termes produit exacts qui diffèrent des guides, combinez retrieval lexical et sémantique. La [recherche hybride Azure](https://learn.microsoft.com/en-us/azure/search/hybrid-search-overview) fusionne les résultats plein texte et vectoriels par reciprocal rank fusion. Reclassez ensuite une shortlist bornée si l’évaluation montre que cela place les passages datés pertinents avant les distracteurs ; le [semantic ranker Azure](https://learn.microsoft.com/en-us/azure/search/semantic-search-overview) décrit ce schéma en seconde étape. Éliminez les chunks qui se chevauchent et assurez-vous que le résultat pointe vers le passage source, pas seulement vers un score ou un résumé généré.

## Examiner les erreurs avant d’élargir le contexte

Analysez les faux positifs et faux négatifs par type de requête, langue et âge du document. Si un guide périmé passe régulièrement avant le guide approuvé actuel, examinez les métadonnées de version et les annotations de classement. Si le passage pertinent n’entre jamais dans l’ensemble de candidats, le problème relève d’abord du rappel ; augmenter la taille du contexte final risque seulement d’ajouter du bruit. La [triade RAG TruLens](https://www.trulens.org/getting_started/core_concepts/rag_triad/) distingue la pertinence du contexte de la groundedness, ce qui aide à séparer une liste de résultats faible d’une réponse qui ignore des preuves utiles.

La précision est une propriété du retrieval, pas la preuve que les affirmations générées sont étayées. Après la recherche, vérifiez la fidélité à partir des passages exacts montrés au modèle. Gardez l’assistant en lecture seule : il peut présenter un guide approuvé, tandis qu’une personne autorisée confirme tout changement important de compte. Définissez les cibles avec des requêtes annotées représentatives plutôt que de considérer le seuil d’un exemple comme universel.

## À retenir

- La précision@k divise les résultats pertinents renvoyés par les k positions ; le rappel a un autre dénominateur.
- Filtrez, recherchez et reclassez selon la bonne source et sa version ; n’élargissez pas le contexte pour masquer un classement faible.
- Évaluez la fidélité de la réponse séparément de la pertinence du retrieval.
