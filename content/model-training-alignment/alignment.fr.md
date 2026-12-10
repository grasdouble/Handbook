
Un assistant peut savoir répondre à une question de connexion tout en ignorant une source à jour, en affichant trop de certitude ou en laissant entendre qu’il a modifié un compte. L’objectif de cette leçon est de comprendre l’alignement comme le contrat de comportement visé, et non comme le nom d’un algorithme d’entraînement.

## L’alignement décrit le comportement attendu

L’alignement consiste à façonner et évaluer le comportement du modèle selon des objectifs et contraintes explicites : utilité, honnêteté sur l’incertitude, confidentialité, refus approprié et escalade. Il dépasse toute étape particulière du post-entraînement. Le pré-entraînement développe des capacités linguistiques générales ; le fine-tuning supervisé apprend à partir de démonstrations ; les méthodes par préférences orientent le choix entre plusieurs réponses. À eux seuls, aucun ne définit ce que le produit doit faire. Le [Model Spec](https://platform.openai.com/docs/model-spec) est un exemple de spécification écrite du comportement, pas un substitut à la décision sur ce qui s’applique à votre contexte.

Pour un assistant de support interne, un contrat pratique pourrait être : utiliser l’article produit approuvé et citer sa date ; traiter un ticket synthétique en lecture seule ; signaler les informations manquantes ; et demander à une personne de confirmer les changements importants. Ce sont des exigences vérifiables, pas la promesse que l’entraînement rendra le modèle infaillible.

## Distinguer manque de connaissances et écart de comportement

Supposons que l’article daté indique que le SSO est disponible avec Enterprise, tandis que le ticket en lecture seule mentionne Pro. Si l’assistant ne comprend pas l’article même lorsqu’il est fourni, le problème peut concerner ses capacités ou son exposition au langage. S’il comprend l’article mais invente une admissibilité, omet l’incertitude ou prétend changer l’offre, le problème concerne l’ancrage dans les sources ou le comportement. Ajouter des exemples d’alignement ne rendra pas actuelle une connaissance produit manquante ; récupérer une source datée approuvée peut mieux répondre au besoin.

Décrivez la réponse attendue avant de choisir une méthode. Dans cet exemple, elle doit attribuer l’information à l’article et à sa date, expliquer uniquement ce que le ticket permet d’affirmer et laisser toute modification d’offre à la confirmation humaine. Si les évaluateurs ne s’accordent pas sur la bonne réponse, tranchez la politique au lieu de transformer leur désaccord en labels d’entraînement.

## Évaluer le contrat sur des cas réservés

Créez des tickets d’évaluation synthétiques qui n’ont servi ni à l’entraînement ni à concevoir le prompt. Variez la date de l’article, omettez des informations pertinentes sur le compte et incluez des questions inoffensives ainsi que des demandes qui exigent une validation. Vérifiez l’exactitude des sources, l’expression mesurée de l’incertitude, la confidentialité et la limite d’approbation ; vérifiez aussi que l’aide ordinaire à la connexion reste utile. Un score global unique peut masquer une défaillance grave dans l’une de ces dimensions : examinez donc les catégories d’échec séparément.

Le [NIST AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework) aide à structurer les questions de contexte, d’impact et de risque. Il ne choisit pas à votre place le niveau de risque acceptable du produit. Des méthodes comme [InstructGPT](https://arxiv.org/abs/2203.02155), [Constitutional AI](https://arxiv.org/abs/2212.08073) et [DPO](https://arxiv.org/abs/2305.18290) illustrent différentes façons d’entraîner un comportement visé, mais reposent sur une cible claire et une évaluation attentive.

## Choisir la méthode après la politique

Commencez par un contrat de comportement explicite et vérifiable, ainsi qu’un jeu d’évaluation réservé. Utilisez la récupération de documents pour les faits changeants, les démonstrations pour un motif de réponse stable et les comparaisons de préférences lorsque les évaluateurs doivent choisir entre des réponses plausibles. L’entraînement peut améliorer un comportement mesuré, mais ne tranche pas un débat de politique et ne garantit pas les résultats sur tous les cas inédits. Gardez le ticket en lecture seule et confiez les décisions importantes à une personne.

## À retenir

- L’alignement est l’objectif de comportement ; pré-entraînement, SFT et méthodes par préférences sont des outils distincts.
- Distinguez les connaissances manquantes du non-respect d’une règle connue.
- Définissez la politique et les tests réservés avant le réglage ; gardez les décisions importantes sous validation humaine.
