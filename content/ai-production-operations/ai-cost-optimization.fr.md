Un assistant prépare des résumés de tickets de connexion. Un modèle moins cher réduit le prix de chaque appel, mais les équipes refusent davantage de brouillons et le modèle de secours intervient plus souvent. Pour savoir si vous économisez vraiment, mesurez le **coût par tâche acceptée** plutôt que le seul prix des tokens.

## Définir la réussite

Pour cet usage, un brouillon est accepté si la personne qui le relit peut l’utiliser sans correction de fond. Convenez de cette règle avant l’essai. Divisez le coût total du parcours par le nombre de tâches acceptées. Comptez les appels, nouvelles tentatives et modèles de secours au numérateur, même si certains tickets n’aboutissent pas. Mesurez séparément le temps de relecture s’il n’entre pas déjà dans le coût. Fixez un taux d’acceptation minimal et suivez le délai de réponse : un prix plus bas ne doit pas masquer un service dégradé.

Prenons une comparaison fictive sur 1 000 tickets par configuration. La version de référence coûte 12 USD et produit 900 brouillons acceptés, soit environ 0,0133 USD chacun. La version moins chère coûte 10 USD et en produit 700, soit environ 0,0143 USD chacun. La facture baisse, mais le résultat accepté coûte plus cher et des brouillons utilisables ont été perdus. Ces chiffres illustrent le calcul, pas une économie attendue.

## Tester un levier à la fois

Si l’entrée coûte le plus, retirez l’historique répété qui ne sert pas au résumé et testez les cas qui dépendent d’un contexte ancien. Pour un préfixe de prompt fréquent, vérifiez les [conditions de mise en cache](https://platform.openai.com/docs/guides/prompt-caching) : le simple fait de répéter un appel ne le rend pas toujours éligible. Si un modèle plus petit convient aux cas simples, commencez par cette tranche. Recomptez les tentatives et les recours au modèle de secours sur le même jeu d’évaluation ; relisez un échantillon pour repérer les écarts de qualité.

Pour une tâche de fond qui accepte l’attente, comparez l’[API de traitement par lots](https://platform.openai.com/docs/guides/batch) au traitement interactif, avec les tarifs et délais actuels. En auto-hébergement, comptez les heures d’accélérateur à un taux d’utilisation réaliste, périodes d’inactivité comprises. La quantification peut réduire la mémoire, mais modifier la précision et le débit : mesurez-les avant de compter une économie.

## Prévoir le retour en arrière

Fixez un budget, un seuil de qualité et une condition de retour avant le déploiement. Associez l’usage et le résultat de chaque tâche sans recopier le ticket. Comparez des trafics comparables : davantage de tickets longs aujourd’hui suffit à changer la moyenne. Gardez la possibilité de rétablir la référence si la qualité ou le délai franchit le seuil convenu.

## À retenir

- Comparez le coût par résultat accepté, en comptant les échecs et les nouvelles tentatives.
- Isolez une modification et suivez qualité, reprises et délai sur le même trafic.
- Définissez une condition de retour avant de changer le traitement en production.
