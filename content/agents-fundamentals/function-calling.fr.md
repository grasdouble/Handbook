Cette leçon présente le function calling comme une proposition structurée du modèle, et non comme une fonction exécutée par celui-ci. Nous allons définir une demande étroite de recherche dans la documentation datée sur la connexion pour aider à traiter un ticket synthétique.

## Définir un petit contrat

Avec le function calling, l’application décrit au modèle une opération et la forme de ses entrées. Le modèle peut renvoyer une proposition d’appel structurée, par exemple un nom de fonction et des arguments. Cette réponse n’est que des données : elle n’exécute pas de code, n’accorde aucun accès et ne prouve pas que la demande est valide. L’application reste responsable de décider si elle l’exécute et comment.

La leçon [Sorties structurées](/prompting-advanced/structured-outputs/) présente les garanties et les limites d’un schéma. Ici, le modèle ne remplit pas une réponse destinée à l’interface : il propose le nom d’une opération et les arguments à lui passer. La représentation précise varie selon les [API OpenAI](https://platform.openai.com/docs/guides/function-calling), [Anthropic](https://docs.anthropic.com/en/docs/agents-and-tools/tool-use/overview) et [Gemini](https://ai.google.dev/gemini-api/docs/function-calling).

Par exemple, l’application pourrait ne proposer qu’une recherche documentaire :

```json
{
  "name": "search_sign_in_docs",
  "description": "Search approved, dated sign-in product documents",
  "parameters": {
    "type": "object",
    "properties": {
      "query": { "type": "string" },
      "product": { "type": "string", "enum": ["Sign-in"] }
    },
    "required": ["query", "product"],
    "additionalProperties": false
  }
}
```

Il s’agit d’une illustration de schéma indépendante d’un fournisseur, pas d’une requête complète pour une API particulière. Une proposition du modèle pourrait nommer `search_sign_in_docs` avec une question sur l’erreur du ticket. Elle reste une simple proposition.

## Reconnaître une proposition conforme

Pour `search_sign_in_docs`, les arguments `{"query":"reset email delayed","product":"Sign-in"}` respectent le contrat. Si `product` manque, ou vaut `"Billing"`, la proposition doit être rejetée. Si le modèle ajoute un champ `url`, il sort aussi du contrat : il ne peut pas élargir la recherche à une source que l’application n’a pas prévue.

Séparez le contrôle du nom d’opération de celui des arguments. Même bien formée, une proposition peut demander un document que la personne connectée n’a pas le droit de lire. La leçon « Exécuter un appel d’outil » traite de l’autorisation, de l’exécution et de l’association du résultat à l’appel.

## Séparer propositions et actions

Utilisez un appel de fonction si le modèle doit proposer l’opération ou ses arguments et que l’application a besoin de les lire sans ambiguïté. Si le parcours connaît déjà ces éléments, lancez la recherche directement. Pour préserver un contrat étroit, n’ajoutez pas de champ que le moteur de recherche ne consomme pas.

À vous de vérifier : `{"query":"reset email delayed","product":"Sign-in"}` arrive sous le nom `search_docs`. Les arguments sont conformes, mais le nom ne correspond pas à l’opération déclarée ; l’application doit refuser la proposition.

## À retenir

- Le function calling produit une proposition structurée ; il n’exécute pas la fonction.
- Un schéma étroit et l’autorisation côté application limitent les demandes possibles.
- Une proposition invalide ou non autorisée doit être refusée.
