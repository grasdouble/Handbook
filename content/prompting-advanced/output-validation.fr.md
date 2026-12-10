Un ticket indique que le client a vu deux débits de 48 $ sur sa carte et demande un remboursement. Le modèle peut renvoyer du JSON valide et le service suivant prendre malgré tout une mauvaise décision. Une validation fiable comporte trois contrôles distincts : la syntaxe, le schéma et le sens métier.

## Vérifier les données en trois étapes

Commencez par parser le JSON. Si la réponse commence par « Voici le résultat », `JSON.parse()` doit échouer au lieu de deviner où débute l’objet. Traitez cela comme une erreur de format. Ensuite, validez la valeur parsée avec un schéma : clés obligatoires, types, enums, longueurs et propriétés inattendues. [Zod](https://zod.dev/basics) en TypeScript et [Pydantic](https://docs.pydantic.dev/latest/concepts/models/) en Python peuvent indiquer le champ invalide. Les fonctions comme [Structured Outputs](https://platform.openai.com/docs/guides/structured-outputs) aident à contraindre la forme ; gardez malgré tout un contrôle local à la frontière de l’application.

Enfin, vérifiez les règles métier à partir de données fiables. Un schéma peut accepter `refund_requested: true` et deux montants signalés de 48. Il ne peut pas établir que le prestataire a réglé deux débits, qu’ils correspondent à la même commande ni que la politique autorise un remboursement automatique. Consultez les données de paiement pertinentes et appliquez des règles déterministes dans votre service. Si les données contredisent le ticket ou si la politique est ambiguë, transmettez le cas pour examen ; ne demandez pas au modèle de décider s’il peut contourner vos contrôles.

Un petit schéma rend le deuxième contrôle explicite :

```ts
const TicketClaim = z.object({
  category: z.enum(['billing', 'account', 'bug']),
  reportedAmounts: z.array(z.number().positive()),
  refundRequested: z.boolean(),
});

const result = TicketClaim.safeParse(payload);
if (!result.success) return { status: 'invalid_schema' };

// Comparez result.data aux paiements et à la politique dans le code.
```

L’objet contient une affirmation extraite d’un message, pas une autorisation de paiement. Utilisez des noms comme `reportedAmounts` pour que le code ultérieur ne confonde pas les déclarations du client et les valeurs confirmées du registre.

## Décider quoi faire en cas d’échec

La validation détermine aussi le flux de contrôle. Une erreur de syntaxe ou de schéma peut justifier une nouvelle tentative limitée avec une correction précise, si l’opération peut être répétée sans risque. Un échec de règle métier demande généralement des données fiables, une solution de repli ou une personne, pas une nouvelle requête qui demande au même modèle de faire mieux. Après le nombre prévu de tentatives, arrêtez et renvoyez une erreur claire ou transmettez le cas. Ne transformez jamais silencieusement un enum inconnu en catégorie voisine et ne laissez pas passer une charge invalide.

Choisissez le contrôle selon la question. Une regex peut vérifier un identifiant précis ; le code ordinaire convient aux limites déterministes et aux règles entre champs ; une personne doit examiner les ambiguïtés à fort impact. Un juge basé sur un LLM peut aider à évaluer des critères flous comme le ton, mais ne prouve ni l’exactitude des faits ni le respect de la politique. Journalisez assez d’éléments pour diagnostiquer les échecs tout en supprimant les données personnelles et secrets, puis testez les détails manquants, ambigus et contradictoires.

## À retenir

- Le parsing vérifie la syntaxe ; le schéma vérifie la forme ; la validation métier vérifie les règles et les faits faisant autorité.
- Séparez les affirmations extraites par le modèle des données confirmées et des décisions d’autorisation.
- Définissez les tentatives limitées et la solution de repli avant qu’une sortie invalide déclenche une action.
