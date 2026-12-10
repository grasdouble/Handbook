Un parseur JSON peut accepter un objet que le service suivant ne sait pas utiliser. Imaginons ce ticket support : « Ma carte a été débitée deux fois de 48 $ ; merci de rembourser le débit en trop. » Si le modèle invente `priority: "whenever"` ou omet un champ requis, demander plus fermement du « JSON valide » ne définit pas une interface fiable. C’est le rôle du schéma.

## Traiter le schéma comme une interface

[JSON Schema](https://json-schema.org/overview/what-is-jsonschema) permet de spécifier les propriétés requises, les types, les enums, les objets imbriqués et l’autorisation ou non de propriétés supplémentaires. Une fonction de génération contrainte par un fournisseur peut orienter la réponse vers cette forme ; le modèle risque donc moins d’émettre une clé absente ou une catégorie inconnue. C’est plus fort qu’une consigne, mais cela ne garantit pas que les valeurs reflètent la réalité ni qu’elles respectent vos règles métier.

Les API des fournisseurs ont un objectif proche, mais des détails différents. Les [Structured Outputs](https://platform.openai.com/docs/guides/structured-outputs) d’OpenAI peuvent contraindre le texte de l’assistant avec `text.format.type = "json_schema"` et `strict: true` dans la Responses API. Le guide signale aussi les refus, que votre application doit gérer, et indique que la première requête avec un nouveau schéma peut prendre plus de temps. La [sortie structurée](https://ai.google.dev/gemini-api/docs/structured-output) de Gemini prend aussi en charge les réponses contraintes par schéma, avec sa propre forme d’API et ses limites de schéma. Le [strict tool use](https://docs.anthropic.com/en/docs/agents-and-tools/tool-use/strict-tool-use) d’Anthropic contraint les arguments d’outils avec `strict: true` et un `input_schema` ; c’est un contrat pour l’entrée d’un outil, pas une façon de contraindre n’importe quel texte de l’assistant. Anthropic documente également des [structured outputs](https://docs.anthropic.com/en/docs/build-with-claude/structured-outputs) pour les formats de réponse contraints. Vérifiez les fonctions et limites de schéma actuelles de chaque fournisseur avant de supposer leur portabilité.

Pour ce ticket, l’interface pourrait exiger `category` parmi `billing | account | bug`, `reported_amounts` comme tableau de nombres et `refund_requested` comme booléen. Rendez une valeur nullable si la source ne la fournit pas ; ne forcez pas le modèle à deviner pour remplir une chaîne obligatoire. Avec un schéma strict, des clés requises et des valeurs nullables conviennent souvent mieux qu’une omission silencieuse des informations inconnues.

## Séparer conformité et vérité

Une réponse telle que `{"category":"billing","reported_amounts":[48,48],"refund_requested":true}` peut respecter le schéma. Elle enregistre toujours ce qu’a signalé le client, pas ce que confirme le prestataire de paiement. Choisissez des noms qui préservent cette distinction (`reported_amounts`, pas `settled_amounts`), gardez les décisions de politique dans le code et consultez les données faisant autorité avant tout remboursement. Un refus, un délai dépassé, une réponse fournisseur mal formée et une décision métier non autorisée mais bien formée exigent aussi un traitement explicite.

## Garder le contrat petit et testable

Utilisez la forme la plus étroite dont le code en aval a réellement besoin. Chaque propriété et description verbeuse augmente le travail de maintenance ; les définitions d’outils et les schémas consomment aussi des tokens d’entrée, comme l’explique la [vue d’ensemble du tool use](https://docs.anthropic.com/en/docs/agents-and-tools/tool-use/overview) d’Anthropic. Testez des tickets représentatifs avec des détails manquants, des formulations ambiguës et des valeurs hors liste. Gardez un parseur ou validateur local à la frontière, limitez les réparations et transmettez les cas non résolus à un recours ou à une personne, au lieu de supposer qu’un schéma corrige les erreurs de contenu.

## À retenir

- Un schéma définit une interface de sortie plus claire qu’une simple consigne.
- Les garanties varient selon le fournisseur ; des arguments d’outil stricts ne sont pas un texte d’assistant contraint.
- La conformité au schéma ne vérifie pas les affirmations et n’autorise pas une action.
