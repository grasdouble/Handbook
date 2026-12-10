Un classement public peut donner l’impression que le choix d’un modèle est réglé. Pourtant, un score élevé sur un test standard répond à une question limitée : comment ce modèle a-t-il réussi ce test, avec cette méthode de notation ? Cela ne prédit pas automatiquement si votre assistant de support traitera de vrais tickets sans risque, assez vite ou à un coût raisonnable.

## Lire le benchmark comme une mesure

Chaque suite mesure une partie différente. [MMLU](https://arxiv.org/abs/2009.03300) teste des connaissances à choix multiple dans 57 matières ; elle peut servir à filtrer la culture générale, mais ne mesure pas directement le jugement au travail. [HumanEval](https://arxiv.org/abs/2107.03374) évalue la génération de code avec pass@k sur des tests cachés, pas la capacité à naviguer dans un dépôt inconnu ou à se remettre d’un appel d’outil raté. [MATH](https://arxiv.org/abs/2103.03874) rassemble 12 500 problèmes de mathématiques de concours : c’est pertinent si la résolution mathématique compte pour votre produit. [GPQA](https://arxiv.org/abs/2311.12022) mesure des questions scientifiques difficiles rédigées par des experts, pas le support client courant. [BIG-Bench](https://arxiv.org/abs/2206.04615) couvre plus de 200 tâches ; cette ampleur peut révéler des lacunes, mais une note globale peut les masquer.

Avant de comparer des scores, lisez ce que le benchmark contient, comment les réponses sont évaluées et quelle version de chaque modèle a été testée. Un petit écart peut relever du bruit, d’un prompt différent ou d’une différence utile uniquement sur ce test. Les suites publiques peuvent aussi plafonner à mesure que les modèles et les prompts sont optimisés pour elles. Un chevauchement avec les données d’entraînement ou la mémorisation peut gonfler les résultats ; le [rapport technique GPT-4](https://arxiv.org/abs/2303.08774) présente ce risque comme un enjeu d’évaluation. Cela ne rend pas les benchmarks inutiles, mais limite ce qu’un score permet de conclure.

## Traduire la question produit en test local

Pour un assistant de support, commencez par choisir la capacité à comparer : conserver les faits d’un ticket, renvoyer les champs requis, sélectionner la bonne recherche de compte ou appliquer la règle de garantie adéquate à un produit endommagé. Créez des cas représentatifs de cette tâche et définissez les échecs acceptables avant d’examiner les résultats. Le [guide evals d’OpenAI](https://platform.openai.com/docs/guides/evals) décrit cette approche adaptée à la tâche.

Mesurez ensuite ce qu’un classement public ne montre pas : réussite de la tâche, affirmations non étayées, format de sortie valide, réussite des appels d’outils, charge de revue, latence et coût par réponse acceptée. Gardez ces dimensions visibles au lieu de les fusionner dans une note globale rassurante. Un modèle mieux informé qui devine sans cesse l’éligibilité d’un produit à la garantie peut être un mauvais choix pour ce workflow.

Servez-vous des benchmarks publics pour présélectionner des candidats quand leurs tâches ressemblent aux vôtres. Utilisez votre propre évaluation pour décider si un candidat satisfait vos seuils dans vos contraintes. Séparez le jeu de test du réglage des prompts, ajoutez des cas ambigus ou incomplets, et relancez l’évaluation après tout changement important du modèle ou du système. Un score de benchmark renseigne sur une performance dans un test défini ; ce n’est pas un certificat d’aptitude à la production.

## À retenir

- Demandez ce que mesure chaque benchmark et ce qu’il laisse de côté.
- Interprétez prudemment les écarts de classement quand les tests plafonnent ou que les données peuvent se recouper.
- Présélectionnez avec les scores publics ; décidez avec des preuves adaptées à la tâche.
