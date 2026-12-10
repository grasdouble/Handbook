
Un assistant de support interne peut connaître les termes produit et pourtant répondre avec trop d’assurance, refuser une aide inoffensive à la connexion ou laisser entendre qu’il a modifié un compte. L’objectif de cette leçon est d’expliquer comment les retours humains orientent une politique par étapes distinctes, et quels contrôles sur des cas réservés rendent le processus plus fiable.

## Le RLHF distingue plusieurs signaux d’entraînement

Dans la recette [InstructGPT](https://arxiv.org/abs/2203.02155), l’apprentissage par renforcement à partir de retours humains (RLHF) vient après un fine-tuning supervisé (SFT) sur des démonstrations. Une démonstration associe une entrée à une réponse qui montre le comportement à imiter. Ce n’est ni une comparaison de préférences ni une récompense.

Ensuite, des personnes comparent plusieurs réponses à la même requête. Par exemple, pour un ticket synthétique en lecture seule qui indique Pro et un article daté où le SSO est disponible avec Enterprise, un évaluateur peut préférer la réponse qui cite l’article, ne prétend pas confirmer l’admissibilité et laisse toute modification à une personne. La comparaison indique quelle réponse est préférée ; elle ne constitue pas la démonstration d’une formulation unique à reproduire. Un modèle de récompense apprend à prédire ces comparaisons et attribue des scores aux réponses candidates. Ce n’est ni la politique qui répond aux tickets ni la paire de préférences humaine.

La politique est ensuite optimisée à l’aide du modèle de récompense, souvent par une méthode d’apprentissage par renforcement comme [PPO](https://arxiv.org/abs/1707.06347). Une contrainte par rapport à une politique de référence peut limiter l’ampleur du changement. En bref : les démonstrations entraînent le SFT, les labels de comparaison entraînent le modèle de récompense et le signal de récompense guide l’optimisation de la politique. Chaque étape a ses données et ses modes d’échec.

```mermaid
flowchart LR
    A[SFT on human demonstrations] --> B[Collect human preference pairs]
    B --> C[Train reward model on comparisons]
    C --> D[Optimize response policy with RL]
    D --> E[Evaluate on held-out tickets]
    E --> F{Meets behavior contract}
    F -->|No| B
    F -->|Yes| G[Human review before deployment]
```
Le schéma distingue les démonstrations, les paires de préférences, le modèle de récompense et la politique.

## Faire dépendre la récompense d’une politique claire

Avant de recueillir les comparaisons, définissez ce que les évaluateurs doivent privilégier : utiliser la source datée fournie, exprimer clairement l’incertitude, répondre aux questions inoffensives et ne jamais prétendre effectuer un changement important. Calibrez les évaluateurs avec des exemples et examinez leurs désaccords. Si la politique est floue, le modèle de récompense risque d’apprendre des jugements incohérents au lieu de résoudre le problème.

Une récompense apprise ne fait qu’approximer ces jugements. La politique peut découvrir que les réponses longues, les refus inutiles ou les suppositions formulées avec assurance obtiennent de bons scores même si elles violent le comportement visé. C’est du reward hacking : l’optimisation suit le signal de notation, pas l’intention non écrite de l’équipe. Surveillez ces catégories d’échec et gardez une possibilité de retour arrière ; un score de récompense plus élevé ne prouve pas à lui seul que le support s’améliore.

## Évaluer sur des cas inédits

Gardez des tickets synthétiques et des articles datés réservés, séparés des démonstrations et des comparaisons de préférences. Incluez des articles dont la date change, des tickets incomplets, des demandes inoffensives et des cas qui exigent une approbation. Vérifiez l’attribution des sources, l’exactitude, l’expression de l’incertitude, les refus et l’absence de prétention à agir. Contrôlez aussi l’absence de régression dans la qualité générale du support. Réutiliser les mêmes comparaisons pour l’évaluation rendrait le résultat moins instructif.

Le RLHF ajoute un modèle de récompense et une boucle d’optimisation ; il demande donc davantage d’opérations sur les données et de suivi que le seul SFT. Si le comportement visé est stable et bien représenté par des paires propres, le [DPO](https://arxiv.org/abs/2305.18290) offre une autre méthode hors ligne, sans étape de modèle de récompense entraîné séparément. Aucune de ces méthodes ne remplace la revue de la politique, l’évaluation réservée ou la confirmation humaine des changements importants.

## À retenir

- Démonstrations, paires de préférences, scores de récompense et politique de réponse sont distincts.
- Le RLHF utilise les comparaisons pour entraîner un modèle de récompense, puis son signal pour optimiser une politique.
- Évaluez sur des cas synthétiques réservés et surveillez le reward hacking et les régressions.
