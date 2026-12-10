À la fin de cette leçon, vous devriez pouvoir reconnaître quand le top-p mérite d’être testé plutôt que de modifier toute la distribution d’échantillonnage. Imaginons que la réponse d’un assistant de support soit généralement appropriée, mais qu’un choix de mot improbable entraîne parfois une phrase dans une direction peu utile. Si ce comportement de queue est le problème précis, l’échantillonnage nucleus offre un réglage ciblé.

## Conserver une masse de probabilité, pas un nombre fixe

À chaque étape, le modèle classe les tokens suivants possibles par probabilité. Le top-p, aussi appelé nucleus sampling, conserve le plus petit ensemble de candidats les plus probables dont la somme des probabilités atteint le seuil choisi, puis échantillonne parmi eux. Comme la distribution du modèle change à chaque étape, le nombre de candidats peut aussi changer. Un seuil plus bas élimine généralement davantage de la queue peu probable ; une valeur de `1` laisse en principe toute la distribution disponible, selon l’implémentation.

C’est différent du top-k, qui fixe un nombre maximal de candidats. Le top-p est utile si vous voulez que l’ensemble s’élargisse ou se resserre selon le degré de confiance du modèle à cette étape précise. Il ne répare pas l’absence de preuves et ne rend pas une réponse factuellement correcte. Le [papier sur le nucleus sampling de Holtzman et ses collègues](https://arxiv.org/abs/1904.09751) présente la méthode ; le [guide des paramètres d’OpenAI](https://platform.openai.com/docs/api-reference/parameter-details) et la [documentation de génération Vertex AI](https://cloud.google.com/vertex-ai/generative-ai/docs/multimodal/content-generation-parameters) décrivent les réglages et plages propres à chaque fournisseur.

## Réservez-le à un problème précis de queue

Vérifiez d’abord que le prompt, les preuves et le format demandé sont corrects. Si toute la réponse est trop irrégulière ou trop uniforme, la température est le réglage général à examiner. Si le ton principal fonctionne et que seuls des détours occasionnels peu probables posent problème, gardez la température et les autres réglages fixes, puis testez le top-p — si le modèle le propose.

Pour l’assistant de support, comparez plusieurs brouillons du même ticket en ne changeant que le top-p. Examinez si l’action proposée reste fidèle et si les détours indésirables deviennent moins fréquents. Ne prenez pas un seul échantillon favorable pour une preuve ; définissez un petit ensemble de relecture et appliquez les mêmes critères à chaque essai. Les fournisseurs peuvent exposer ou implémenter les options d’échantillonnage différemment : consultez la documentation du modèle exact avant de reprendre une valeur.

## Gardez les contrôles de sécurité à part

Le top-p détermine quels tokens suivants peuvent être échantillonnés ; ce n’est ni une modération, ni une vérification factuelle, ni une règle de politique. Un ensemble plus étroit peut encore contenir une affirmation incorrecte. Pour une réponse destinée à un client, vérifiez les faits du compte et validez indépendamment toute action proposée. La [documentation de modération d’OpenAI](https://platform.openai.com/docs/guides/moderation) illustre la différence entre les contrôles de modération et les réglages de génération.

## À retenir

- Le top-p conserve des candidats jusqu’à atteindre une masse de probabilité cumulée : leur nombre peut varier à chaque étape.
- Testez-le si des détours peu probables occasionnels posent problème alors que le reste de la réponse convient.
- Séparez les preuves, les règles de politique et la modération de l’échantillonnage.
