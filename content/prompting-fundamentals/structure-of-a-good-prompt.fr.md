
Quand vous demandez à un modèle de classer un ticket de support, une consigne d'une ligne peut masquer plusieurs décisions : quelles catégories sont possibles, quels indices comptent et si vous voulez un label ou une explication. Une structure courte rend ces choix visibles avant la réponse.

Le [guide OpenAI sur les prompts](https://developers.openai.com/api/docs/guides/prompt-guidance) recommande de préciser l'objectif, les informations utiles, les contraintes et la réponse attendue. Un modèle pratique comprend la **tâche**, le **contexte**, les **contraintes** et la **sortie**. Voyez-le comme une liste de vérification, pas comme une cérémonie obligatoire : omettez une rubrique si elle n'apporte rien.

## Quatre éléments, une tâche claire

- **Tâche :** Utilisez un verbe d'action et nommez le travail : classer, résumer, comparer ou réécrire.
- **Contexte :** Fournissez les faits qui influencent la réponse. Le mot « support » ne permet pas de deviner les règles de votre équipe.
- **Contraintes :** Indiquez les limites importantes, comme les catégories autorisées ou les faits à ne pas supposer.
- **Sortie :** Précisez la forme voulue, notamment s'il faut ajouter une explication.

Par exemple, « Classe ce ticket » manque de précision. « Réponds avec un seul label » limite la sortie, mais ne définit toujours pas les labels. Voici un prompt complet sans exemple ; le ticket est l'entrée à traiter, pas un exemple résolu :

```text
Tâche : Classe le ticket de support avec un seul label.
Contexte : Bug = une fonction du produit ne marche pas ; Facturation = un
problème de paiement ; Question = une demande d'information sans problème
signalé ; Satisfaction = un avis positif sans demande ni problème.
Contraintes : Si le client signale un problème du produit, choisis Bug même
si son message contient aussi un compliment. N'invente aucun fait.
Sortie : Réponds uniquement Bug, Facturation, Question ou Satisfaction.

Ticket : « Le tableau de bord est clair, mais l'export de mes factures affiche une erreur. »
```

La réponse vérifiable est `Bug` : le client signale une panne du produit. Le compliment ne l'efface pas. Ici, les instructions définissent la règle ; aucun ticket antérieur n'est associé à sa réponse attendue. Cette distinction compte : un exemple peut montrer un motif, mais ne remplace pas des instructions absentes ou contradictoires.

## Gardez seulement la structure utile

Ajoutez un rôle uniquement si un point de vue précis change la tâche. « Agis en expert » donne rarement une règle utilisable ; « trie des tickets pour l'équipe de support logiciel » peut clarifier la situation. De même, ne demandez pas une explication détaillée si un autre système attend un seul label. Le [guide de bonnes pratiques d'Anthropic](https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/claude-prompting-best-practices) met l'accent sur des instructions claires et des critères de réussite.

Essayez de retirer une ligne à la fois. Si son retrait rend la réponse attendue moins claire ou plus difficile à vérifier, gardez-la. Sinon, le prompt plus court sera plus facile à maintenir. Une structure soignée améliore la clarté, pas la véracité d'informations absentes ou incorrectes.

## À retenir

- La tâche, le contexte, les contraintes et la sortie révèlent les choix que le modèle devrait autrement deviner.
- Définissez le sens des catégories dans les instructions ; séparez le ticket des exemples de démonstration.
- Gardez uniquement les éléments qui améliorent la précision ou facilitent la vérification.
