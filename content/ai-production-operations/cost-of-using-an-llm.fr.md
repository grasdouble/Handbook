L’assistant de support résume un ticket de connexion pour qu’une personne puisse reprendre le dossier. Avant de promettre un budget mensuel, estimez d’abord le coût d’un résumé. Vous pourrez ensuite ajuster l’estimation au volume réel et aux appels que le parcours ajoute.

## Compter les tokens facturés

Un token est un morceau de texte compté par le modèle. Les tokens d’entrée comprennent la consigne, le ticket et les extraits de documentation transmis avec lui. Les tokens de sortie correspondent à ce que le modèle génère. Vérifiez ce que le fournisseur compte dans chaque catégorie : certains modèles facturent aussi des tokens de raisonnement ou distinguent l’entrée ordinaire de l’entrée mise en cache.

Pour compter l’entrée, utilisez le [compteur du fournisseur](https://docs.anthropic.com/en/docs/build-with-claude/token-counting) ou relevez l’usage renvoyé par l’API sur quelques cas synthétiques. Pour estimer la sortie, mesurez des résumés de longueurs différentes plutôt que d’utiliser la limite maximale comme si chaque réponse l’atteignait.

## Calculer une demande, puis un mois

Prenons un tarif **fictif** de 1 USD par million de tokens d’entrée et 4 USD par million de tokens de sortie. Pour un ticket qui consomme 800 tokens d’entrée et 200 de sortie :

- Entrée : 800 ÷ 1 000 000 × 1 USD = 0,0008 USD.
- Sortie : 200 ÷ 1 000 000 × 4 USD = 0,0008 USD.
- Total : 0,0016 USD par résumé, soit 48 USD pour 30 000 résumés de ce type.

Refaites le calcul avec 400 tokens de sortie. Vous devriez obtenir 0,0024 USD par résumé, soit 72 USD pour le même volume. Le trafic est inchangé : seule la longueur de la réponse explique l’écart. Utilisez les [tarifs publiés](https://developers.openai.com/api/docs/pricing) de votre modèle pour une vraie estimation et gardez les unités visibles dans le calcul.

## Budgéter le parcours complet

Si 5 % des 30 000 demandes nécessitent chacune une nouvelle tentative facturée au même tarif, ajoutez 1 500 appels : le premier scénario passe de 48 à 50,40 USD. Un autre modèle de secours peut avoir un tarif différent. Comptabilisez aussi l’indexation par embeddings, les outils facturés à part ou, en auto-hébergement, le temps de réservation des machines, même lorsqu’elles attendent du trafic.

Estimez un cas court, un cas courant et un cas long. Présentez une fourchette et comparez-la ensuite aux compteurs réels. Vous saurez si l’écart vient du trafic, du nombre d’appels par ticket ou de la taille des requêtes, plutôt que de changer de modèle à l’aveugle.

## À retenir

- Appliquez séparément les tarifs d’entrée et de sortie, en gardant les bonnes unités.
- Multipliez par les appels facturés, pas seulement par le nombre de tickets.
- Séparez les coûts d’indexation, d’outils et d’hébergement du coût d’une génération.
