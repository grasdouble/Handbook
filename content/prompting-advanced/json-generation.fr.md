Un ticket support indique : « J’ai passé une commande hier. Ma carte a été débitée deux fois de 48 $. Je n’ai pas reçu de reçu pour le second débit. Merci de me rembourser aujourd’hui. » Un modèle peut renvoyer quelque chose qui ressemble à des données sans que leur usage soit sûr. Il faut distinguer trois questions : peut-on parser la sortie, respecte-t-elle la forme attendue, et est-elle valide pour votre activité ?

## Commencer par la syntaxe

Le mode JSON est utile quand le premier besoin est une syntaxe lisible par une machine. Par exemple, le [mode JSON](https://platform.openai.com/docs/guides/text-generation#json-mode) d’OpenAI demande au modèle de produire un objet JSON ; dans la Responses API, son format est `text.format: { type: 'json_object' }`. Une consigne classique comme « renvoie uniquement du JSON » peut aussi aider, mais aucune de ces options ne définit les champs requis. Le mode JSON garantit un JSON valide, pas la présence des bonnes clés ni de valeurs correctes.

Cet objet est du JSON valide :

```json
{"category":"billing","priority":"whenever","refund":true}
```

Il peut pourtant être inutilisable : `priority` ne fait peut-être pas partie du vocabulaire autorisé, `refund` n’est peut-être pas un champ attendu par votre application, et l’affirmation du client ne prouve pas que deux paiements ont été débités. La réussite de `JSON.parse()` ne répond qu’à la première question. Traitez la valeur parsée comme une entrée non fiable : le parsing n’en fait pas une décision fiable.

## Ajouter un schéma quand la forme compte

Si le code branche sur un champ, décrivez le contrat au lieu d’ajouter des consignes comme « respecte le format ». Un JSON Schema peut rendre `category` et `priority` obligatoires, limiter leurs valeurs à celles que vous connaissez et rejeter les propriétés inattendues. Les fonctions de génération contrainte d’OpenAI [Structured Outputs](https://platform.openai.com/docs/guides/structured-outputs), les [structured outputs](https://docs.anthropic.com/en/docs/build-with-claude/structured-outputs) d’Anthropic et la [sortie structurée](https://ai.google.dev/gemini-api/docs/structured-output) de Gemini peuvent imposer un schéma pris en charge. Elles réduisent les erreurs de forme ; elles ne prouvent pas que le modèle a correctement extrait les informations du ticket.

Utilisez aussi un validateur dans l’application quand le résultat franchit une frontière logicielle. Des bibliothèques comme [Zod](https://zod.dev/basics), [Pydantic](https://docs.pydantic.dev/latest/concepts/models/) ou un validateur JSON Schema peuvent contrôler la valeur reçue et fournir à votre code un chemin d’échec explicite. C’est particulièrement utile lors d’un changement de fournisseur, de la relecture de réponses enregistrées ou des tests d’un prompt sans API à schéma.

## Vérifier le sens dans le système de référence

Un schéma peut définir `refund_requested` comme un booléen. Il ne peut pas confirmer qu’un remboursement est autorisé ni que le prestataire de paiement a enregistré deux débits réglés. Pour ce ticket, le modèle peut classer la demande en facturation et extraire les deux montants annoncés de 48 $. Votre application doit comparer cette affirmation aux données de paiement avant de lancer un remboursement, puis transmettre les cas incertains ou contradictoires à une personne.

Choisissez le format le plus léger qui convient à la frontière : le mode JSON pour une extraction à faible risque que votre code validera ; une sortie contrainte par schéma quand le code en aval dépend d’une forme stable ; des règles métier déterministes et des données fiables pour autoriser une action. Limitez les nouvelles tentatives et ne prenez jamais une réponse conforme au schéma pour une preuve de véracité.

## À retenir

- Un JSON valide concerne la syntaxe, pas les champs obligatoires ni les valeurs permises.
- La conformité au schéma vérifie la forme ; la validation métier vérifie les règles et les faits fiables.
- Avant une action importante, vérifiez les affirmations auprès du système de référence.
