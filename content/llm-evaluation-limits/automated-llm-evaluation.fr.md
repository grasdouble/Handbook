Quand un assistant de support traite des milliers de tickets, vérifier chaque réponse manuellement n’est pas réaliste. L’automatisation peut rejouer des cas et repérer vite les régressions, mais seulement si chaque contrôle mesure une exigence définie. Un score vert n’est pas un verdict neutre : les données, la grille et le modèle juge le façonnent.

## Choisir le bon contrôle pour chaque exigence

Commencez par un jeu figé d’entrées représentatives et de résultats attendus. Lancez d’abord des contrôles déterministes pour les propriétés dont le résultat est observable : la sortie se parse-t-elle en JSON au format requis, contient-elle l’identifiant du ticket, évite-t-elle un outil indisponible et conserve-t-elle un champ obligatoire ? Ces contrôles sont rapides et reproductibles. Ils ne peuvent pas décider si un résumé est bien formulé ou utile.

Pour la qualité en texte libre, utilisez une grille écrite et un modèle juge uniquement pour les dimensions qu’il peut évaluer de façon cohérente. [G-Eval](https://arxiv.org/abs/2303.16634) décrit l’évaluation guidée par une grille ; [OpenAI Evals](https://developers.openai.com/api/docs/guides/evals) et les [graders](https://platform.openai.com/docs/guides/graders) distinguent la configuration des tests et les types de correcteurs, notamment les contrôles exacts, la similarité, le score par modèle et l’exécution de code. Le prompt du juge doit préciser quelles preuves utiliser, définir l’échec et demander une justification courte liée à la sortie, pas une note générique.

## Chercher les biais du juge, pas seulement son accord

Un juge LLM peut récompenser une réponse plus longue, favoriser une position ou préférer les sorties qui ressemblent à son propre style. [MT-Bench](https://arxiv.org/abs/2306.05685) a documenté des biais de position, de verbosité et d’auto-préférence. Pour comparer deux résumés, comparez A à B, puis inversez l’ordre ; si la préférence change avec la position, le signal n’est pas stable. Confrontez les décisions du juge à des exemples dont le résultat est connu, puis examinez les faux succès comme les faux échecs. L’accord avec un juge ne constitue pas une vérité de référence.

Pour un assistant de support qui utilise la recherche documentaire, séparez la qualité de récupération et celle de la réponse. [Ragas](https://docs.ragas.io/en/stable/concepts/metrics/available_metrics/) propose des mesures comme la précision et le rappel du contexte, ainsi que la pertinence et la fidélité de la réponse. Si la politique de retour n’a jamais été récupérée, améliorer la formulation ne corrigera pas l’échec de recherche. Un score fusionné masque le composant à réparer.

## Protéger les mises en production par comparaison et audit

Comparez chaque changement à une référence clairement nommée et examinez les régressions cas par cas. La [comparaison d’expériences Braintrust](https://www.braintrust.dev/docs/evaluate/compare-experiments) illustre ce bon principe. Gardez aussi un échantillon récent en plus des cas figés : les cas répétés assurent la reproductibilité, tandis que les nouveaux peuvent révéler une dérive ou un surapprentissage du jeu d’évaluation. Si le juge, le modèle, la grille ou l’index de recherche change, recalibrez le dispositif ; les scores de configurations différentes ne sont pas forcément comparables.

Enfin, soumettez une petite sélection délibérée — succès, échecs, cas serrés et situations à fort impact — à une revue humaine. Le [guide de revue humaine de Braintrust](https://www.braintrust.dev/docs/annotate/human-review) explique comment ce retour aide à valider les scoreurs et à repérer les cas manqués. Suivez les désaccords, la latence et le coût du juge en plus des résultats de tâche. Si une métrique ne s’explique pas ou contredit régulièrement les exemples audités, ne la laissez pas seule protéger la mise en production.

## À retenir

- Automatisez les exigences claires et répétables ; limitez les juges à des questions de qualité précises.
- Testez les biais de position, de verbosité et d’auto-préférence au lieu de supposer le juge neutre.
- Comparez à une référence, séparez les modes d’échec et auditez les cas que le score peut manquer.
