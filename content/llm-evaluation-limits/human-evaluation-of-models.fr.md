Certains échecs n’apparaissent pas dans un contrôle de schéma. Une réponse peut sembler plausible tout en paraissant accusatrice, en masquant une inconnue ou en laissant le prochain agent de support sans consigne claire. L’évaluation humaine sert à juger ces aspects et à choisir laquelle de deux réponses imparfaites aide le mieux la personne concernée.

## Définir ce que les annotateurs doivent juger

Imaginez deux résumés d’un ticket où un client dit avoir résilié son abonnement, mais constate un nouveau prélèvement de renouvellement. L’un affirme que la résiliation est effective ; l’autre rapporte le prélèvement et laisse le statut de résiliation à vérifier. Un évaluateur ne devrait pas simplement choisir la phrase la plus élégante. La grille doit poser des questions distinctes : les faits énoncés sont-ils étayés, l’incertitude est-elle claire, le relais est-il utile, le ton est-il respectueux ? Une grille précise transforme un désaccord en indice sur ce qui manque de clarté.

Rédigez et testez les consignes avant d’agrandir l’équipe. Le [guide d’évaluation humaine de Hugging Face](https://github.com/huggingface/evaluation-guidebook/blob/main/contents/human-evaluation/using-human-annotators.md) recommande de concevoir les consignes de façon itérative et d’estimer la qualité. Le [guide qualité de Human Signal](https://docs.humansignal.com/guide/quality) considère également la revue, l’arbitrage et le suivi de l’accord comme des étapes du travail. Fournissez des exemples de réussite claire, d’échec clair et de cas limite ; discutez-en avant de collecter des labels à grande échelle.

## Choisir un format de notation adapté

Utilisez réussite/échec pour une exigence non négociable, comme la divulgation d’une information privée de compte. Un [item Likert](https://www.qualtrics.com/experience-management/research/likert-scales/) avec des ancres peut suivre une seule dimension, comme l’utilité, à condition de définir les extrêmes et le milieu. Ne demandez pas aux annotateurs de fusionner exactitude, ton et exhaustivité dans une seule note.

Si la décision de mise en production consiste à choisir la réponse que vous montreriez vraiment, utilisez une comparaison pairwise à l’aveugle. Le [modèle de Bradley–Terry](https://www.jstor.org/stable/2334029) peut résumer les préférences sur de nombreuses comparaisons, mais n’en explique pas la raison ; conservez la grille et une justification courte. La revue pairwise demande plus de jugements que la notation d’une réponse, réservez-la donc aux choix serrés ou importants.

## Traiter les désaccords comme une information

Les statistiques d’accord décrivent la cohérence, pas la vérité. Le [kappa de Cohen](https://doi.org/10.1177/001316446002000104) sert souvent à deux annotateurs qui attribuent des catégories ; l’[alpha de Krippendorff](https://repository.upenn.edu/asc_papers/43/) accepte plusieurs annotateurs, des labels manquants et différents niveaux de mesure. Aucun de ces coefficients ne prouve que la grille est valide. Examinez les exemples interprétés différemment, clarifiez les consignes ambiguës et arbitrez les décisions qui influencent une mise en production.

Préservez aussi la qualité en gérant la fatigue. La [synthèse sur la qualité de l’annotation](https://aclanthology.org/2024.cl-3.1/) décrit l’influence des consignes, de l’organisation des revues, de l’arbitrage et de la gestion des annotateurs sur les labels. Limitez les sessions, réintroduisez des exemples de calibration et suivez les désaccords au fil d’une session ; leur hausse en fin de séance peut signaler une fatigue ou des critères confus, pas des personnes négligentes.

Pour vous exercer, demandez à deux évaluateurs de noter indépendamment le même petit lot de réponses à des tickets. L’objectif n’est pas un accord parfait : chacun doit pouvoir expliquer les désaccords à l’aide de la grille, puis améliorer toute consigne interprétée différemment.

## À retenir

- Faites appel à des personnes pour les jugements subjectifs, ambigus et comparatifs, pas pour les contrôles qu’un parseur peut trancher.
- Séparez les dimensions de la grille et choisissez un format adapté à la décision.
- Traitez l’accord et la fatigue comme des signaux à examiner, pas comme une preuve que les labels sont justes.
