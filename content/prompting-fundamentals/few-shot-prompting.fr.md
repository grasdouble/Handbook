
Un exemple propre peut montrer le format, mais il n'explique pas forcément comment distinguer plusieurs catégories de tickets. Si la règle comprend plusieurs cas importants ou une frontière récurrente, ajoutez un petit ensemble choisi avec soin plutôt qu'une série de quasi-doublons.

Le **few-shot prompting** fournit au modèle plusieurs exemples résolus — chacun associe une entrée à sa sortie attendue — avant la nouvelle entrée à traiter. Les exemples peuvent faciliter la compréhension d'un motif, mais les instructions énoncent toujours la tâche et les règles. Ils ne doivent pas les contredire. Le [guide Google sur le few-shot](https://cloud.google.com/vertex-ai/generative-ai/docs/learn/prompts/few-shot-examples) recommande de garder des exemples cohérents et de tester leur effet.

## Montrez des cas différents de façon cohérente

Reprenez les mêmes définitions de catégories que précédemment. Les instructions définissent les catégories et la règle de priorité ; les exemples les illustrent :

```text
Classe ce ticket de support comme Bug, Facturation, Question ou Satisfaction.
Bug = une fonction du produit ne marche pas ; Facturation = un problème de
paiement ; Question = une demande d'information sans problème signalé ;
Satisfaction = un avis positif sans demande ni problème.
Si une panne du produit est signalée, choisis Bug même si le message
contient aussi un compliment. Réponds avec un seul label de la liste.

Exemple 1 :
Ticket : « Le guide de démarrage était clair et facile à suivre. »
Label : Satisfaction

Exemple 2 :
Ticket : « L'application plante quand j'ouvre les réglages. »
Label : Bug

Exemple 3 :
Ticket : « Ma carte a été débitée deux fois ce mois-ci. »
Label : Facturation

Exemple 4 :
Ticket : « L'offre de base comprend-elle le SSO ? »
Label : Question

Classe maintenant :
Ticket : « Le tableau de bord est superbe, mais l'export des factures affiche une erreur. »
```

La réponse attendue est `Bug` : le ticket signale une panne du produit, même s'il contient un compliment. Les quatre exemples gardent le même format et couvrent des catégories différentes. C'est la règle de priorité explicite — et pas les exemples à eux seuls — qui tranche le cas mixte.

## Gardez un ensemble utile

Choisissez des exemples qui ajoutent une distinction importante. Répéter cinq variantes de la même plainte de facturation allonge le prompt sans montrer un nouveau comportement. Gardez les labels corrects et la mise en forme cohérente ; un exemple mal étiqueté peut enseigner la mauvaise association. Si un cas limite compte, ajoutez un cas représentatif et formulez la règle de décision. Ne supposez pas que le modèle déduira une politique générale à partir de quelques exemples.

Vérifiez le prompt sur un nouveau ticket, pas sur un ticket déjà montré. Pour « J'aime le nouveau tableau de bord, mais il plante quand j'ouvre les rapports », la règle indique que la réponse vérifiable est `Bug`. Si le prompt fonctionne seulement sur les exemples, revoyez les définitions ou les exemples et testez à nouveau. En ajouter davantage n'est pas automatiquement préférable : le prompt s'allonge et devient plus difficile à maintenir. Le [guide de bonnes pratiques d'Anthropic](https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/claude-prompting-best-practices) recommande de définir des critères de réussite et d'évaluer les changements.

## À retenir

- Le few-shot utilise plusieurs paires entrée-sortie cohérentes pour illustrer des cas différents.
- Les instructions définissent les règles ; les exemples les démontrent et doivent leur correspondre.
- Ajoutez seulement les exemples qui montrent une distinction utile, puis testez sur de nouvelles entrées.
