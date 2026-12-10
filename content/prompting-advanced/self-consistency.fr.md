Pour un même ticket — « Ma carte a été débitée deux fois de 48 $ ; merci de rembourser le débit en trop » — plusieurs échantillons du modèle peuvent tous choisir la catégorie `billing`. Cet accord aide à repérer une classification instable. Il ne prouve ni que le client a été débité deux fois ni qu’un remboursement est autorisé.

## Voter sur une réponse définie

L’auto-cohérence, décrite par [Wang et al.](https://arxiv.org/abs/2203.11171), échantillonne plusieurs chemins de raisonnement et retient une réponse finale fréquente au lieu de s’appuyer sur un seul chemin. Elle peut être utile pour des tâches bornées comme la classification ou l’extraction, lorsqu’une réponse incohérente coûte cher. Définissez d’abord les réponses possibles et normalisez-les avant de les compter : `Billing`, `billing` et `billing ` ne doivent pas devenir trois votes distincts. Un schéma avec un enum restreint est plus sûr que la comparaison d’explications libres ; consultez les [Structured Outputs](https://platform.openai.com/docs/guides/structured-outputs).

Gardez le prompt, le modèle et la tâche identiques entre les échantillons, en autorisant assez de variation pour explorer d’autres réponses. Pour le ticket, échantillonnez une catégorie telle que `billing | account | bug`, pas un paragraphe libre. Si les catégories sont partagées, renvoyez « non résolu » ou demandez une revue au lieu de choisir silencieusement une réponse. Définissez tout seuil d’accord à partir d’une évaluation sur des cas représentatifs annotés, pas d’un pourcentage universel.

## L’accord n’est pas une vérification

Une majorité peut répéter la même erreur. Les échantillons d’un même modèle peuvent partager des angles morts, s’appuyer sur le même contexte trompeur ou suivre avec assurance une hypothèse fausse. Si les cinq sorties indiquent `billing`, cela montre un accord sur l’étiquette, pas que deux débits ont été réglés. Le modèle ne peut pas non plus établir que la politique autorise un remboursement. Vérifiez ces faits auprès des données de paiement et appliquez la règle de remboursement dans le code.

Mesurez la méthode sur des exemples de test à part dont les catégories sont connues : comparez la précision d’un échantillon à celle de plusieurs, examinez les erreurs qui restent corrélées et vérifiez si l’abstention en cas de désaccord aide. Incluez des tickets ambigus et des cas où les preuves de paiement manquent. Une réponse stable mais fausse reste fausse ; gardez des vérifications externes pour toute action importante.

## Prévoir le coût des échantillons

Chaque échantillon consomme des tokens et ajoute de la latence ; des appels simultanés utilisent aussi les limites de requêtes et de tokens. Le [guide d’optimisation](https://developers.openai.com/api/docs/guides/model-optimization) et le [guide des évaluations](https://developers.openai.com/api/docs/guides/evals) d’OpenAI recommandent de mesurer le comportement du modèle, tandis que son [guide des limites de débit](https://platform.openai.com/docs/guides/rate-limits) explique l’effet des appels répétés sur la capacité. Commencez par un petit nombre fixe d’échantillons, plafonnez la longueur des sorties et n’interrompez la collecte que si votre politique évaluée le permet. Ne conservez tous les échantillons pour le débogage que si les règles de confidentialité et de rétention le permettent ; n’enregistrez pas de données client inutiles.

## À retenir

- Normalisez une réponse finale contrainte avant de voter entre plusieurs échantillons.
- L’accord mesure la cohérence, pas la vérité ; les échantillons peuvent partager la même erreur.
- Évaluez le gain sur des cas annotés et vérifiez indépendamment les faits importants.
