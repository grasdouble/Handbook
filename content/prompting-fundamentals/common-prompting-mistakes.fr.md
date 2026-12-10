
Quand un prompt rate sa cible, ajouter des mots n'est pas toujours la solution. Cherchez d'abord ce que le modèle a dû deviner. Les guides [OpenAI](https://platform.openai.com/docs/guides/prompt-engineering), [Gemini](https://ai.google.dev/gemini-api/docs/prompting-strategies) et [Azure](https://learn.microsoft.com/en-us/azure/ai-services/openai/concepts/prompt-engineering) recommandent tous de préciser la tâche et le contexte utile.

Utilisez comme diagnostic le classificateur de tickets des leçons précédentes. Le résultat attendu est un label : `Bug`, `Facturation`, `Question` ou `Satisfaction`.

## Corrigez la décision manquante

- **Tâche vague :** « Regarde ce ticket. » Remplacez-la par une action : « Classe ce ticket. »
- **Catégories floues :** Le modèle ne peut pas connaître le sens que votre équipe donne à « urgent » ou « problème ». Définissez brièvement chaque label permis.
- **Contexte absent :** Incluez le texte du ticket et toute règle utile à son interprétation. Ne vous attendez pas à ce que le modèle connaisse vos règles internes.
- **Sortie inutilisable :** Si votre processus attend un seul label, écrivez « Réponds avec un seul label ». Si vous voulez aussi une justification, demandez deux champs précis.
- **Plusieurs tâches à la fois :** « Classe, résume, présente des excuses et rédige une réponse » regroupe des tâches distinctes. Commencez par le classement ; demandez l'étape suivante séparément, si nécessaire.

Voici une version courte avec un résultat vérifiable :

```text
Classe ce ticket de support comme Bug, Facturation, Question ou Satisfaction.
Bug = une fonction du produit ne marche pas ; Facturation = un problème de
paiement ; Question = une demande d'information ; Satisfaction = un avis
positif sans problème ni demande signalés.
Si le ticket signale une panne du produit, choisis Bug même s'il contient un compliment.
Réponds avec un seul label. N'invente aucun fait.

Ticket : « Le tableau de bord est clair, mais l'export des factures affiche une erreur. »
```

Le label attendu est `Bug`. Si la réponse est un paragraphe, la contrainte de sortie manque peut-être ou n'est pas respectée. Si le modèle choisit `Satisfaction`, la règle de priorité doit être plus claire. C'est un indice plus utile que de lui demander simplement de « réessayer ».

## Évitez les retouches sans fin

Les instructions et les exemples n'ont pas le même rôle. Les instructions indiquent la tâche et les règles de décision. Un exemple résolu associe une entrée fictive à la sortie attendue ; il peut montrer un format ou un cas limite. Ajouter des exemples ne réparera pas forcément une règle contradictoire : corrigez d'abord la règle. Si les instructions sont claires mais que le modèle rate toujours le même motif, un exemple représentatif peut aider. Gardez les exemples cohérents ; ils ne garantissent pas que la prochaine réponse sera juste.

Après une ou deux révisions, testez le prompt sur un autre ticket dont vous connaissez la réponse. Si le résultat reste incorrect, réexaminez les catégories, les informations fournies, le modèle ou l'outil. Le [guide de prompting d'Anthropic](https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/claude-prompting-best-practices) conseille de définir des critères de réussite et d'évaluer, plutôt que d'ajuster à l'aveugle.

## À retenir

- Cherchez ce que le modèle a dû deviner : tâche, contexte, règle ou sortie.
- Séparez les instructions des données à traiter et des exemples résolus.
- Faites une petite révision, puis vérifiez-la sur un nouveau cas dont vous connaissez la réponse.
