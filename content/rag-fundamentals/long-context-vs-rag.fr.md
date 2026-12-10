La réponse sur la récupération de compte se trouve quelque part dans des pages d’aide datées. L’assistant doit-il tout charger dans un grand prompt, chercher quelques passages ou combiner les deux ? Cette leçon compare le long contexte à la génération augmentée par récupération (RAG), explique quand chacun est utile et rappelle les limites de contexte du modèle.

## Plus de capacité n’est pas une stratégie de sélection

La [fenêtre de contexte](/llm-fundamentals/context-window/) définit la quantité d’entrées qu’une requête peut contenir. Un modèle à long contexte accepte davantage de matière, ce qui aide lorsqu’une personne a déjà sélectionné un petit ensemble borné de documents à comparer ou à résumer intégralement. La [présentation des modèles Anthropic](https://docs.anthropic.com/en/docs/about-claude/models/overview) et le [guide Google sur le long contexte Gemini](https://ai.google.dev/gemini-api/docs/long-context) décrivent ces capacités. La fenêtre reste finie, et une fenêtre plus grande ne choisit pas la source actuelle, pertinente ou autorisée.

Si la réponse tient dans un paragraphe parmi des centaines de fichiers, tout envoyer laisse au modèle le soin de trouver la preuve. Vous risquez aussi de dépasser la fenêtre ou de mélanger plusieurs versions du même document.

## Ce que change la récupération

Le RAG recherche dans une collection avant la génération et ajoute au prompt les passages sélectionnés, idéalement avec les détails de source et de version. Le [guide OpenAI Retrieval](https://platform.openai.com/docs/guides/retrieval) décrit la récupération de fichiers et de chunks pertinents. Cette approche est utile lorsque le passage pertinent n’est pas connu à l’avance, que la collection change ou que le système doit examiner la provenance et appliquer les droits d’accès. Elle réduit le texte lu par le modèle, mais ses résultats peuvent rester périmés, hors sujet, incomplets ou non autorisés si l’ingestion et les filtres sont défaillants.

Pour l’assistant interne, la récupération peut retrouver le guide de connexion actuel et approuvé ainsi qu’un ticket synthétique consultable en lecture seule. Le modèle doit expliquer uniquement ce que ces sources étayent ; une personne confirme les changements importants au compte. Si aucun passage récupéré ne répond à la question, l’assistant doit le dire au lieu de combler le manque par une supposition.

## Quand lire des documents entiers ou combiner les méthodes

Le long contexte convient lorsque la personne ou un workflow précédent a déjà sélectionné un ensemble borné de documents pertinents et que la tâche nécessite de lire chacun en entier — par exemple comparer deux versions d’une politique de connexion. La récupération est généralement un meilleur premier choix lorsque le corpus est vaste et que la réponse est rare. Une approche hybride peut récupérer quelques documents candidats, puis laisser le modèle examiner les documents sélectionnés en entier. La sélection reste ainsi vérifiable tout en permettant un raisonnement sur les documents complets lorsque c’est utile.

Le prompt caching peut réduire le traitement répété de préfixes de prompt inchangés ; il ne décide pas quels documents doivent y figurer. Consultez le [guide de cache OpenAI](https://platform.openai.com/docs/guides/prompt-caching) et celui d’[Anthropic](https://docs.anthropic.com/en/docs/build-with-claude/prompt-caching) pour le fonctionnement propre à chaque fournisseur. Le cache est une optimisation, pas un remplacement de la récupération, des vérifications d’actualité ou des limites de contexte.

## Décider avec un petit test

Comparez les approches sur des questions de connexion représentatives. La lecture intégrale convient lorsque les documents pertinents sont déjà connus, délimités et doivent être lus en entier, par exemple pour comparer deux versions d’une politique. La récupération convient lorsque l’assistant doit découvrir quelles preuves comptent dans une vaste collection. Vérifiez que la bonne source datée est incluse, qu’une ancienne politique ne détourne pas la réponse et que les affirmations restent étayées. Mesurez aussi le temps et le coût : aucune méthode n’est toujours moins chère ou plus précise.

## À retenir

- Une grande fenêtre de contexte transporte davantage d’entrées, mais ne sélectionne pas les preuves pertinentes ou actuelles.
- Le RAG recherche d’abord ; la lecture intégrale aide quand les documents pertinents sont déjà délimités.
- Une approche hybride récupère des candidats puis lit les documents choisis en entier ; vérifiez les preuves et respectez les limites de contexte dans tous les cas.
