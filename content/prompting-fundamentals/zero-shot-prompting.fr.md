
Reprenez la tâche de classement de tickets de la leçon précédente. Le message est : « Le tableau de bord est clair, mais l'export de mes factures affiche une erreur. » Vous voulez obtenir l'un des quatre labels, sans avoir montré au modèle de paires de tickets et de réponses.

Cette approche s'appelle le **zero-shot prompting** : vous demandez au modèle d'accomplir une tâche avec des instructions et une entrée, sans exemple résolu. « Zero-shot » ne veut pas dire « sans contexte ». Vous fournissez tout de même le ticket et les règles nécessaires. Les [stratégies de prompting de Google](https://ai.google.dev/gemini-api/docs/prompting-strategies) distinguent cette approche du prompting avec exemples.

## Essayez sans exemple

```text
Classe ce ticket de support comme Bug, Facturation, Question ou Satisfaction.
Bug = une fonction du produit ne marche pas ; Facturation = un problème de
paiement ; Question = une demande d'information sans problème signalé ;
Satisfaction = un avis positif sans demande ni problème.
Si une panne du produit est signalée, choisis Bug même si le message
contient aussi un compliment. N'invente aucun fait absent du ticket.
Réponds avec un seul label : Bug, Facturation, Question ou Satisfaction.

Ticket : « Le tableau de bord est clair, mais l'export de mes factures affiche une erreur. »
```

La réponse attendue et vérifiable est `Bug` : le ticket signale qu'une fonction du produit ne marche pas. Le prompt ne contient aucune paire de démonstration. Les instructions définissent le sens des labels et le dernier ticket est l'entrée à classer. Distinguer ces rôles permet de vérifier plus facilement si un exemple ajouté par la suite est réellement utile.

Le zero-shot est un bon premier essai si la tâche et les catégories sont familières et peuvent être décrites simplement. Il est aussi plus facile à analyser : en cas d'erreur, vous pouvez corriger une règle ou ajouter du contexte sans vous demander si un exemple a introduit un motif non souhaité. Le [guide d'OpenAI](https://developers.openai.com/api/docs/guides/prompt-engineering) recommande des instructions explicites et des contraintes claires.

## Vérifiez la frontière, pas seulement le cas facile

Avant d'ajouter un exemple, essayez un autre ticket dont vous connaissez la réponse. Par exemple, « L'offre de base comprend-elle le SSO ? » devrait produire `Question`, pas un paragraphe ni une réponse inventée sur l'offre. Une demande d'information n'est pas un défaut signalé. Si le modèle adopte un autre format, précisez la consigne de sortie. Si votre équipe définit les catégories autrement, indiquez ces définitions au lieu de supposer qu'une démonstration les expliquera.

Le zero-shot peut suffire pour une tâche claire et répétée. Il devient moins fiable quand un label propre à l'équipe ou une frontière subtile sont difficiles à expliquer. Rendez d'abord la règle de décision explicite. Si elle est claire, mais que le motif ou le format attendu ne passe toujours pas, essayez un exemple résolu. Pour les cas limites récurrents, plusieurs exemples variés peuvent être plus instructifs que des reformulations répétées. Testez chaque version sur de nouveaux messages : un prompt qui fonctionne sur un cas ne prouve pas qu'il classera tous les tickets correctement.

## À retenir

- Le zero-shot utilise des instructions et une entrée, sans exemple résolu.
- « Sans exemple » ne veut pas dire « sans contexte » : définissez les labels et la sortie.
- Vérifiez un nouveau cas connu avant de décider s'il faut ajouter des exemples.
