À la fin de cette leçon, vous devriez pouvoir décider quand les embeddings aident à retrouver des contenus liés et distinguer cette recherche d’un modèle qui rédige une réponse. Imaginons un ticket de support indiquant que les e-mails de réinitialisation arrivent, mais que le nouveau mot de passe est refusé. Un article d’aide peut décrire le même problème avec d’autres mots ; une recherche par mots-clés risque de manquer le lien.

## Un embedding représente le contenu, il ne répond pas

Un modèle d’embeddings transforme une entrée — phrase, image ou autre contenu — en vecteur, c’est-à-dire une liste ordonnée de nombres. Une fonction de comparaison peut classer les vecteurs selon leur distance ou leur similarité. Ces nombres ne forment pas une explication lisible et n’ont pas de sens garanti pris isolément. Ils sont utiles parce que le modèle a appris à placer des contenus liés dans des zones proches. Le [guide embeddings d’OpenAI](https://platform.openai.com/docs/guides/embeddings) présente les vecteurs et la similarité ; le [papier SBERT](https://arxiv.org/abs/1908.10084) décrit des embeddings de phrases conçus pour être comparés efficacement.

Dans l’exemple du ticket, une application peut encoder la description du client et le texte des articles d’aide, puis retrouver les passages dont la représentation est proche. C’est de la **recherche sémantique** : trouver un contenu pertinent même si les mots exacts diffèrent. Le résultat est une liste classée de correspondances, pas une réponse rédigée ni la preuve qu’un passage est correct. Un modèle génératif peut ensuite lire un passage sélectionné et proposer une réponse, mais il s’agit d’un autre composant avec une autre sortie.

## Faites correspondre l’outil au travail de recherche

Les embeddings peuvent servir à la recherche, aux recommandations, au clustering et à la détection de doublons. Ils sont utiles quand l’objectif est de « trouver des éléments de sens proche ». Pour une grande collection, un index vectoriel peut éviter de comparer une requête à chaque élément ; [FAISS](https://faiss.ai/) est une bibliothèque de recherche de similarité et de clustering. Les [leçons Google sur les embeddings](https://developers.google.com/machine-learning/crash-course/embeddings/) donnent des exemples de ces usages.

La similarité n’est pas la vérité, et une correspondance proche n’est pas forcément la bonne règle pour ce client. La qualité dépend du modèle, des textes comparés, du découpage des passages et de l’index. Une négation ou un détail discret peut changer l’action à entreprendre même si deux descriptions paraissent globalement similaires. Gardez les passages sources à disposition et évaluez si la recherche retrouve les éléments nécessaires à la tâche au lieu de supposer qu’un score élevé suffit.

## Tester une petite recherche

Créez une petite collection contenant le ticket, un article sur les échecs de réinitialisation de mot de passe et des pages d’aide sans rapport. Lancez une recherche avec le texte du ticket, puis avec une reformulation. Examinez les passages renvoyés au lieu de supposer que le classement est correct. Le critère de réussite est que les cas pertinents remontent assez haut pour être repérés par une personne, sans que des contenus hors sujet écartent les éléments utiles. Si le test échoue, améliorez le texte, le découpage, le modèle ou le système de recherche avant de demander à un générateur de rédiger à partir des résultats.

## À retenir

- Un embedding est un vecteur qui sert à comparer des contenus, pas un résumé lisible ni une réponse.
- La recherche par embeddings retrouve des candidats similaires ; un modèle génératif peut ensuite rédiger à partir des éléments retenus.
- Vérifiez la recherche au regard de la tâche et des sources : la similarité ne prouve pas qu’une affirmation est correcte.
