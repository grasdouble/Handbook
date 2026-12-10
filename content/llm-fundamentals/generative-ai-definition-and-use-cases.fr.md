À la fin de cette leçon, vous devriez pouvoir décider si l’IA générative convient à une tâche et nommer une vérification nécessaire. Imaginez une équipe de support qui veut transformer un long ticket client en réponse courte et courtoise. Un modèle peut rédiger cette réponse, mais l’équipe doit vérifier qu’elle reflète bien le ticket au lieu de simplement paraître convaincante.

## La génération est un type de tâche parmi d’autres

L’IA générative désigne des systèmes qui produisent de nouveaux contenus — texte, images, audio ou données synthétiques — à partir de motifs appris pendant l’entraînement. C’est différent d’un classificateur, qui choisit une étiquette dans un ensemble défini, ou d’un programme à règles qui suit des conditions explicites. Le [glossaire d’apprentissage automatique de Google](https://developers.google.com/machine-learning/glossary/generative) en donne une définition concise.

« Nouveau » ne signifie pas créé à partir de rien ni forcément original. Un modèle apprend des régularités statistiques dans des exemples, puis s’en sert pour produire une sortie à partir d’une entrée ou d’une consigne. Les générateurs de texte produisent souvent une suite de tokens ; les générateurs d’images peuvent employer une autre méthode, comme la diffusion, qui transforme progressivement du bruit en image. Le [papier Transformer](https://arxiv.org/abs/1706.03762) et le [papier sur la diffusion](https://arxiv.org/abs/2006.11239) décrivent des approches influentes, pas une règle selon laquelle tous les systèmes génératifs auraient la même architecture.

## Choisissez-la pour une sortie ouverte

Pour le ticket de support, la génération est utile si le but est d’obtenir un brouillon, un résumé ou plusieurs formulations. Elle convient moins comme seul moyen de fixer un montant de remboursement, de confirmer l’état d’un compte ou d’appliquer une règle précise. Ces décisions demandent des données fiables, des règles explicites ou un modèle de prédiction évalué séparément. Une réponse générée peut s’appuyer sur des dossiers fiables, mais l’application doit les fournir et contrôler la réponse.

Un premier test pratique consiste à préciser la sortie demandée et son critère d’acceptation. Par exemple : « Rédige une réponse de deux phrases en utilisant uniquement les faits du ticket ; ne promets pas de résolution. » Une personne peut vérifier que chaque affirmation est étayée et que le brouillon ne prend aucun engagement non autorisé. Si la tâche est plutôt « orienter ce ticket vers l’une des cinq équipes », comparez un classificateur et un générateur, puis mesurez lequel répond le mieux au besoin.

## Distinguez le plausible du vrai

Les systèmes génératifs peuvent produire des phrases fluides mais fausses, incomplètes ou incohérentes avec le contexte fourni. On parle souvent d’hallucination ; le [guide Anthropic pour les réduire](https://docs.anthropic.com/en/docs/test-and-evaluate/strengthen-guardrails/reduce-hallucinations) propose des moyens de limiter et de vérifier ce risque. Un ton assuré n’est pas une preuve.

Utilisez un générateur quand la variation ou la synthèse est utile, puis adaptez la relecture aux enjeux. Vérifiez toute affirmation qui peut avoir un effet sur un client, et confiez les décisions exigeant exactitude ou expertise à un logiciel classique ou à une personne qualifiée. Pour une image, vérifiez les droits et les détails visuels ; pour une réponse de support, contrôlez les règles et les faits liés au compte.

## À retenir

- L’IA générative produit des contenus ouverts ; ce n’est ni le choix d’une étiquette fixe ni l’application d’une règle.
- Choisissez-la quand un brouillon ou une synthèse est utile, et définissez les critères d’une bonne sortie.
- Une sortie plausible peut être fausse : vérifiez les affirmations importantes auprès de sources fiables.
