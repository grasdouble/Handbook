
Votre assistant comprend les tickets de connexion, mais omet les dates de ses sources ou laisse entendre qu’il peut modifier des comptes. L’objectif de cette leçon est de décider quand le fine-tuning supervisé peut enseigner un motif récurrent et comment vérifier son transfert à des tickets inédits.

## Le fine-tuning apprend à partir d’exemples

Le SFT entraîne le modèle sur des exemples associant une entrée à une sortie souhaitée. Contrairement au pré-entraînement général, il enseigne une tâche de réponse définie ; contrairement à l’entraînement par préférences, il ne compare pas une réponse préférée à une réponse rejetée. La réponse cible est une démonstration, pas un score de récompense ni une politique.

Utilisez le SFT pour des habitudes stables : citer une source approuvée et sa date, reconnaître l’incertitude et ne jamais prétendre modifier un compte. Pour des faits produit absents ou périmés, récupérez plutôt l’article daté à jour au moment de la réponse.
```mermaid
flowchart TD
    A{Repeated response pattern}
    A -->|No| B[Use prompt or retrieval]
    A -->|Yes| C{Target response agreed}
    C -->|No| D[Clarify policy first]
    C -->|Yes| E{Clean synthetic examples ready}
    E -->|No| F[Prepare input and target examples]
    F --> G[Fine-tune and evaluate]
    E -->|Yes| G
    G --> H{Held-out behavior improved}
    H -->|No| I[Review labels or simpler fixes]
    H -->|Yes| J[Human review before deployment]
```
Le schéma aide à décider si un écart de comportement récurrent et stable justifie le fine-tuning supervisé.

## Faire enseigner l’objectif par chaque démonstration

Utilisez un ticket synthétique avec l’article approuvé comme contexte. L’article du 12 août 2026 indique que le SSO est disponible avec Enterprise ; le ticket en lecture seule mentionne Pro. Une réponse cible pourrait dire : « L’article du 12 août indique que le SSO est disponible avec Enterprise. Ce ticket mentionne Pro ; une personne doit confirmer tout changement d’offre. » Cela enseigne l’attribution, la mesure et la limite d’approbation.

Vérifiez l’exactitude et la cohérence des réponses cibles. Utilisez des données synthétiques, supprimez les secrets et évitez les réponses contradictoires à des tickets similaires. Distinguez les exemples de règles des réponses à un ticket précis. Consultez le [guide d’entraînement Transformers](https://huggingface.co/docs/transformers/training) et la [documentation PEFT](https://huggingface.co/docs/peft/index) : les outils ne remplacent pas de bons labels.

## Évaluer sur des tickets jamais vus

Réservez des tickets synthétiques avant l’entraînement. Variez les dates d’articles, omettez des détails d’offre et incluez des demandes exigeant une approbation. Comparez les modèles réglé et initial sur les mêmes entrées ; vérifiez les sources, l’incertitude, l’absence de prétention à agir et les régressions sur le support ordinaire.

La perte d’entraînement indique l’adaptation aux exemples, pas le transfert. Si les résultats réservés stagnent, examinez les labels et le contexte ou essayez un changement de prompt ou de récupération. [PEFT](https://huggingface.co/docs/peft/index) peut réduire les paramètres entraînés, mais n’améliore pas la qualité des labels.

## Utiliser le SFT pour un motif stable

Ne fine-tunez que lorsque la tâche et la règle d’approbation sont stables. Gardez les faits récents dans des documents datés récupérés à la demande, les tickets en lecture seule et les changements importants sous validation humaine. Si les évaluateurs sont en désaccord, tranchez la politique d’abord ; pour choisir entre des réponses plausibles, utilisez des comparaisons de préférences.

## À retenir

- Le SFT apprend à partir d’entrées et de réponses cibles, pas de paires de préférences ni de scores de récompense.
- Utilisez des exemples synthétiques avec un contexte daté et une limite de validation claire.
- Réservez des tickets d’évaluation et vérifiez le transfert, les sources et les régressions.
