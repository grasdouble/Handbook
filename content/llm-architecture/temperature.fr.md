À la fin de cette leçon, vous devriez pouvoir décider si la température est le bon réglage pour un problème de génération. Imaginons qu’un assistant rédige des réponses à des tickets de réinitialisation de mot de passe. La réponse est pertinente, mais les essais alternent entre des formulations très brèves et très développées. La température mérite un test lorsque la dispersion générale des choix de tokens semble trop large ou trop étroite — pas lorsque les faits du compte manquent.

## La température modifie la dispersion générale

À chaque étape de génération, le modèle attribue des scores aux tokens suivants possibles. La température redimensionne ces scores avant leur conversion en probabilités de sélection. Une valeur plus basse concentre davantage la distribution autour des candidats les mieux notés ; une valeur plus élevée l’aplatit et permet à des candidats moins bien classés d’avoir plus d’influence. Elle agit sur le caractère général de l’échantillonnage, plutôt que d’imposer un nombre fixe de candidats ou un seuil de masse de probabilité.

Les plages numériques et valeurs par défaut dépendent du fournisseur et du modèle. Par exemple, la documentation des paramètres [OpenAI](https://platform.openai.com/docs/api-reference/parameter-details), [Anthropic Messages](https://docs.anthropic.com/en/api/messages) et des [réglages de génération Gemini](https://ai.google.dev/api/generate-content) décrit leurs comportements respectifs. Consultez la documentation actuelle au lieu de supposer qu’une valeur se transpose telle quelle d’un modèle à l’autre. La température peut aussi ne pas avoir d’effet dans certains modes de décodage sans échantillonnage.

## Réglez-la selon la variation recherchée

Pour une réponse de support qui doit respecter une politique connue, commencez par fixer les preuves, les consignes et le format de sortie. Si le brouillon est correct mais que sa formulation varie trop, comparez une température plus basse et une plus élevée en gardant le prompt, le modèle et les autres réglages fixes. Si vous voulez plusieurs formulations distinctes mais pertinentes, testez une distribution plus large et relisez les échantillons. Évaluez le comportement sur plusieurs essais : une seule sortie ne suffit pas à établir la fiabilité d’un réglage.

Une petite expérience doit mesurer un résultat lié à la tâche — par exemple, si chaque brouillon préserve les faits du ticket et évite une promesse non autorisée — et non simplement si une version « sonne mieux ». Ne changez qu’un réglage d’échantillonnage à la fois. Si le problème vient d’un détour rare plutôt que du style global de la réponse, un réglage de la queue des probabilités peut être plus direct ; la température est l’ajustement général.

## Ne confondez pas stabilité, sécurité et vérité

Une valeur basse peut rendre la formulation plus régulière, mais elle n’ajoute aucun fait, ne corrige pas un prompt trompeur, n’impose pas un schéma et ne rend pas une réponse fausse correcte. Ce n’est pas une frontière de sécurité ni une garantie de déterminisme. Le [guide Azure sur la reproductibilité](https://learn.microsoft.com/en-us/azure/ai-services/openai/how-to/reproducible-output) explique que celle-ci n’est pas garantie, même avec une graine aléatoire.

Pour l’assistant de support, quelle que soit la température choisie, vérifiez la prochaine action proposée par rapport au compte réel et aux règles du support. Utilisez la température pour ajuster la variation seulement après avoir défini un contrat de sortie et un contrôle qualité reproductible.

## À retenir

- La température ajuste la concentration générale des choix d’échantillonnage ; elle ne contrôle ni le format ni la vérité.
- Testez-la si toute la réponse est trop variable ou trop rigide, en ne changeant qu’un réglage à la fois.
- Une réponse plus régulière doit quand même être vérifiée par rapport aux faits et aux règles fiables.
