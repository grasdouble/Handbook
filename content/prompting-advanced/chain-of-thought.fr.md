Le client indique que sa carte a été débitée deux fois de 48 $ et demande un remboursement. Une réponse soignée qui dit « remboursement approuvé » peut pourtant sauter la question importante : les données de paiement montrent-elles bien deux débits réglés ? Pour une tâche en plusieurs étapes, demandez des résultats intermédiaires vérifiables plutôt que la révélation d’un raisonnement privé.

## Décomposer la tâche en éléments probants

Les recherches de [Wei et al.](https://arxiv.org/abs/2201.11903) ont étudié des exemples qui montrent les étapes intermédiaires et constaté des progrès sur certaines tâches qui enchaînent plusieurs étapes de raisonnement. Ces travaux ne signifient pas que chaque application doive demander la totalité du raisonnement caché d’un modèle. Une longue explication est difficile à vérifier, peut exposer des détails sensibles sans utilité et peut tout de même contenir des erreurs. Un champ d’éléments probants concis ou une suite d’artefacts typés est plus facile à examiner.

Pour ce ticket, séparez le travail en étapes. D’abord, extrayez ce que rapporte le client : deux débits, de 48 $ chacun, et une demande de remboursement. Conservez une courte citation ou un extrait source pour chaque affirmation. Ensuite, laissez le code interroger le prestataire de paiement et comparer les transactions réglées pour la commande. Enfin, rédigez une réponse courte à partir du résultat vérifié ou transmettez le cas non résolu à une personne. L’extraction intermédiaire est une affirmation à vérifier, pas une conclusion qui prouve qu’un remboursement est dû.

Le prompt peut demander un artefact compact plutôt qu’un raisonnement caché :

```text
Extrayez uniquement les faits énoncés dans le ticket.
Renvoyez en JSON reported_charge_count, reported_amounts,
refund_requested, evidence_quote et unknowns.
Ne décidez pas si un remboursement est autorisé.
```

La sortie attendue peut signaler deux montants annoncés de 48 et citer le message du client. Votre code peut ensuite vérifier si le registre contient deux débits réglés, calculer le montant éventuellement admissible et appliquer la politique. Ces étapes sont vérifiables indépendamment ; l’explication du modèle ne les remplace pas.

## Régler les contrôles de raisonnement avec soin

Les modèles conçus pour le raisonnement peuvent raisonner en interne sans exposer ce processus. Le [guide de raisonnement](https://platform.openai.com/docs/guides/reasoning) d’OpenAI décrit les niveaux d’effort, tandis que la [vue d’ensemble sur l’ingénierie des prompts](https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview) d’Anthropic met l’accent sur les critères de réussite et les évaluations. Commencez par une tâche claire et mesurez si un niveau d’effort améliore les cas visés ; un niveau plus élevé peut augmenter le coût et la latence sans garantir les faits. Pour les calculs ou contrôles de politique que le code peut vérifier à faible coût, utilisez le code.

Si une personne doit comprendre une décision, fournissez les faits sources, la règle appliquée et le résultat, pas un brouillon mental brut. Séparez le texte destiné au client des artefacts internes, limitez les journaux et ne faites jamais du raisonnement visible ou caché votre unique garde-fou. Si une étape manque de preuves ou contredit le système de référence, arrêtez-vous et transmettez le cas au lieu de demander une explication plus longue.

## À retenir

- Découpez les tâches complexes en petits artefacts comparables à la source ou vérifiables par le code.
- Demandez des éléments probants concis et les inconnues, pas une chaîne de pensée privée.
- Une explication convaincante ne vaut pas vérification ; consultez les données faisant autorité avant une décision importante.
