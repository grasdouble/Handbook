À la fin de cette leçon, vous devriez pouvoir choisir une approche de modèle selon la sortie dont une tâche a besoin. Prenons un ticket de support indiquant que les e-mails de réinitialisation arrivent, mais que le nouveau mot de passe est refusé. Le premier modèle à choisir dépend du besoin — orienter le ticket, estimer un délai, retrouver des cas semblables ou rédiger une réponse — et non du nom le plus récent.

## Commencez par une réponse mesurable

Si la sortie est une catégorie parmi un ensemble connu — « facturation », « connexion » ou « autre », par exemple — la tâche relève de la **classification**. Avec des exemples étiquetés, un classificateur supervisé apprend à prédire ces catégories ; la [présentation de la classification par Google](https://developers.google.com/machine-learning/crash-course/classification) en explique les bases. Si la sortie est un nombre, comme un délai d’attente estimé, la **régression** peut convenir. Elle apprend à partir d’exemples dont le résultat numérique est connu ([leçon Google sur la régression](https://developers.google.com/machine-learning/crash-course/linear-regression)). Ces deux approches ont besoin de données d’entraînement représentatives et d’une méthode pour mesurer les erreurs.

Si les tickets ne sont pas étiquetés et que le but est de découvrir des groupes récurrents, le **clustering** peut organiser les exemples similaires pour les faire examiner par une personne ([présentation du clustering par Google](https://developers.google.com/machine-learning/clustering/overview)). Un groupe observé est une régularité à examiner, pas automatiquement une catégorie ou une décision correcte.

## Distinguez la recherche de la rédaction

Un modèle d’**embeddings** convertit un contenu en vecteur — une liste de nombres qui permet de comparer des similarités. Un système de support peut encoder le ticket puis rechercher, dans une collection d’articles d’aide, les passages dont le sens est proche. Il renvoie des vecteurs ou des résultats de recherche, pas une explication prête à envoyer au client. La [leçon Google sur les embeddings](https://developers.google.com/machine-learning/crash-course/embeddings/video-lecture) présente cette représentation.

Un **modèle génératif**, comme un grand modèle de langage (LLM), produit du texte ou une autre sortie ouverte. Il peut utiliser les passages retrouvés pour rédiger une réponse, mais recherche et génération restent deux étapes distinctes : une correspondance pertinente ne prouve pas que le passage est juste, et un brouillon fluide ne prouve pas qu’il le respecte. Gardez la source visible et vérifiez la réponse proposée.

D’autres familles servent à d’autres tâches. L’**apprentissage par renforcement** entraîne un comportement à partir d’actions et de récompenses dans un environnement ; le [papier de recherche AlphaGo](https://www.nature.com/articles/nature16961) en est un exemple célèbre. Un **modèle de génération d’images** produit des images. Un **modèle multimodal** peut traiter ou produire plusieurs types de données, par exemple du texte et des images ; la [documentation des modèles Gemini](https://ai.google.dev/gemini-api/docs/models) décrit des exemples pour plusieurs modalités. Ces termes désignent des capacités ou des méthodes d’apprentissage, pas des catégories forcément exclusives.

## Faites correspondre le modèle à la tâche

Pour le ticket sur le mot de passe, une équipe de destination fixe appelle une classification ; un délai estimé, une régression ; la recherche de cas similaires, des embeddings ; la rédaction d’une réponse adaptée, un générateur. Un produit peut combiner ces composants, mais chacun doit être évalué selon son rôle : précision du routage, pertinence des résultats ou fidélité et utilité du brouillon. Commencez par l’approche la plus ciblée qui répond au besoin, puis ajoutez un générateur seulement si la tâche demande un texte ouvert.

## À retenir

- Choisissez selon la sortie attendue : étiquette, nombre, groupe, similarité ou contenu nouveau.
- Les embeddings comparent ou retrouvent des éléments liés ; un modèle génératif rédige une réponse.
- Un système combiné demande des vérifications distinctes pour chaque composant.
