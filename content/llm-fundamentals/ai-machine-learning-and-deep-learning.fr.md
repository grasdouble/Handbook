Nous avons vu qu’un assistant peut résumer un ticket de support. Maintenant, suivons cette même tâche pour distinguer trois termes souvent mélangés : **intelligence artificielle (IA)**, **machine learning** et **deep learning**. Ils ne désignent pas trois synonymes : ils s’emboîtent comme des catégories de plus en plus précises.

## Une hiérarchie, pas trois étiquettes équivalentes

L’IA est le terme le plus large : il désigne les systèmes conçus pour accomplir des tâches comme classer, prédire ou générer du contenu. Le **machine learning**, ou apprentissage automatique, est une partie de l’IA dans laquelle le système ajuste son comportement à partir d’exemples, plutôt que de dépendre uniquement de règles écrites à la main. Le **deep learning**, ou apprentissage profond, est une partie du machine learning qui utilise des réseaux de neurones comportant plusieurs couches de calcul.

On peut donc résumer la relation ainsi :

- **IA** : la grande famille de méthodes ;
- **machine learning** : des motifs appris à partir de données ;
- **deep learning** : des motifs appris par des réseaux de neurones à plusieurs couches.

Tout système de deep learning relève du machine learning, et tout système de machine learning relève de l’IA. L’inverse n’est pas vrai : un système à règles peut relever de l’IA sans apprendre à partir d’exemples, et une méthode de machine learning n’est pas nécessairement du deep learning.

## Appliquer ces catégories au ticket

Imaginons trois façons d’aider l’équipe de support. Un système à règles pourrait repérer « mot de passe refusé » et remplir un modèle de résumé. Il fonctionne bien si les formulations prévues apparaissent, mais peut manquer une phrase inhabituelle. C’est une solution automatisée, et l’IA au sens large inclut aussi des approches fondées sur des règles.

Un système de machine learning pourrait apprendre à classer des tickets d’après des exemples déjà étiquetés : « problème de connexion », « commande » ou « facturation ». En observant de nombreux exemples, il apprend des régularités utiles pour attribuer une catégorie à un nouveau ticket. Il faut toujours choisir les exemples, définir les catégories et vérifier les erreurs.

Un système de deep learning peut apprendre des représentations plus riches du texte grâce à des couches de calcul connectées. Un grand modèle de langage qui rédige un résumé de ticket appartient à cette branche. Cela ne signifie pas que chaque morceau du produit est un réseau de neurones : des instructions et des règles ordinaires peuvent encore encadrer le modèle, par exemple pour demander un format précis.

## Pourquoi cette distinction est utile

Ces mots aident à poser des questions plus précises. « C’est de l’IA » indique très peu. « Le système classe les tickets à partir d’exemples » nous apprend déjà que les données et les catégories comptent. « Un modèle de deep learning rédige le résumé » précise encore davantage la méthode, sans garantir que la sortie est exacte.

Pour notre ticket, la bonne méthode dépend du besoin. Si l’équipe veut seulement trier quelques catégories stables, une solution simple peut suffire. Si elle veut un résumé souple de formulations variées, un modèle entraîné sur le langage peut être utile, mais il faudra vérifier le résumé. La méthode la plus complexe n’est pas automatiquement la meilleure.

## À retenir

- IA est la catégorie générale ; le machine learning en est un sous-ensemble, et le deep learning un sous-ensemble du machine learning.
- Les règles, l’apprentissage à partir d’exemples et les réseaux de neurones sont des approches différentes.
- Choisissez et évaluez une méthode selon la tâche : ici, produire un résumé fidèle du ticket.