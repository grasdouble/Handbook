
Votre prompt zero-shot indique déjà la tâche et les labels possibles, mais le modèle ajoute peut-être un commentaire au lieu de répondre avec un seul label. Si la règle est claire et que le principal problème concerne la forme de réponse, une démonstration unique peut rendre le motif attendu concret.

Le **one-shot prompting** contient un exemple résolu : une entrée fictive associée à la sortie souhaitée. Cet exemple complète les instructions ; il ne remplace ni la règle ni le vrai ticket. Les [stratégies de prompting de Google](https://ai.google.dev/gemini-api/docs/prompting-strategies) présentent les exemples comme un moyen de guider le motif de réponse.

## Ajoutez un exemple propre

Gardez les catégories et la règle de décision explicites, puis montrez une paire entrée-réponse avant le nouveau ticket :

```text
Classe ce ticket de support comme Bug, Facturation, Question ou Satisfaction.
Bug = une fonction du produit ne marche pas ; Facturation = un problème de
paiement ; Question = une demande d'information sans problème signalé ;
Satisfaction = un avis positif sans demande ni problème.
Si une panne du produit est signalée, choisis Bug même si le message
contient un compliment. Réponds avec un seul label de la liste.

Exemple :
Ticket : « Ma carte a été débitée deux fois pour l'abonnement de ce mois-ci. »
Label : Facturation

Classe maintenant :
Ticket : « Le tableau de bord est clair, mais l'export de mes factures affiche une erreur. »
```

La réponse attendue pour le nouveau ticket est `Bug` : l'export échoue. L'exemple résolu montre un cas différent et clair, où un ticket correspond à un seul label concis. Les instructions définissent toujours la tâche et les catégories ; la démonstration montre la forme attendue de l'entrée et de la sortie. Un seul exemple n'enseigne pas toutes les frontières et ne garantit pas la réponse.

## Choisissez un exemple qui enseigne une chose

Utilisez une paire courte et représentative, avec le format exact que vous voulez retrouver. Ici, `Facturation` illustre un problème de paiement et une réponse limitée au label. Évitez d'ajouter des commentaires à l'exemple si vous ne voulez pas de commentaires dans la réponse. Évitez aussi de traiter l'exemple comme l'unique définition : si des problèmes de paiement et des pannes de produit se recoupent, écrivez une règle de priorité dans les instructions au lieu d'espérer qu'une seule démonstration règle la question.

Testez le prompt sur un nouveau ticket de paiement, par exemple « Mon paiement par carte a été refusé au moment de payer ». La sortie vérifiable est uniquement `Facturation`. Si le modèle reproduit la structure mais choisit la mauvaise catégorie, précisez la règle ; s'il choisit la bonne catégorie mais ajoute du texte, renforcez la contrainte de sortie. Les [bonnes pratiques d'Anthropic](https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/claude-prompting-best-practices) recommandent de définir des critères de réussite et de tester.

Le one-shot est utile quand un cas propre communique un format ou un motif courant difficile à décrire. Si vous devez montrer plusieurs catégories ou distinguer un cas limite récurrent, passez à quelques exemples au lieu d'entasser des exceptions dans une seule démonstration.

## À retenir

- Le one-shot associe une paire d'entrée et de sortie aux instructions.
- Gardez l'exemple court et cohérent avec la réponse demandée.
- Corrigez les règles floues dans les instructions ; un exemple illustre, il ne garantit rien.
