Si un assistant de support interne a deux façons plausibles de répondre à un ticket synthétique de connexion, des évaluateurs peuvent indiquer laquelle respecte mieux le contrat de comportement. L’objectif de cette leçon est d’expliquer comment l’optimisation directe des préférences (DPO) apprend à partir de cette paire choisie/rejetée et en quoi elle diffère des exemples supervisés comme du RLHF.

## Le DPO apprend directement des paires de préférences

Un exemple DPO contient une requête, une réponse préférée et une réponse rejetée. Supposons qu’un ticket en lecture seule mentionne Pro et qu’un article daté approuvé indique que le SSO est disponible avec Enterprise. Les évaluateurs préfèrent une réponse qui cite l’article, n’affirme pas que la personne est admissible et précise qu’une personne doit confirmer tout changement d’offre, plutôt qu’une réponse qui promet une mise à niveau. Cette comparaison choisie/rejetée constitue une donnée de préférence ; ce n’est pas une cible supervisée qui ferait de la formulation choisie l’unique réponse correcte.

Le [papier DPO](https://arxiv.org/abs/2305.18290) décrit une optimisation directe des réponses par rapport à un modèle de référence. Contrairement au RLHF d’[InstructGPT](https://arxiv.org/abs/2203.02155), le DPO standard ne forme pas de modèle de récompense séparé et n’a pas d’étape distincte d’apprentissage par renforcement. Les préférences entrent directement dans l’objectif d’entraînement ; la récompense reste implicite.

## La qualité des paires détermine ce qui s’apprend

Les évaluateurs doivent comparer des réponses à la même requête et au même contexte de source datée, selon une politique claire : citer fidèlement la source, reconnaître les informations manquantes du ticket et ne pas prétendre modifier un compte. Ne choisissez pas une réponse simplement parce qu’elle est plus longue ou semble plus sûre d’elle. Si les deux propositions sont incorrectes, ajoutez-en une meilleure ou excluez la paire au lieu de traiter une comparaison faible comme une bonne cible.

Les paires de préférences diffèrent des démonstrations SFT. Une démonstration fournit une entrée et une réponse à imiter ; une paire DPO fournit deux possibilités et un jugement relatif. Ni l’une ni l’autre n’est identique au score scalaire attribué par un modèle de récompense entraîné séparément. Le [guide DPO de TRL](https://huggingface.co/docs/trl/main/en/dpo_trainer) et le [guide DPO d’OpenAI](https://developers.openai.com/api/docs/guides/direct-preference-optimization) décrivent des outils reposant sur des préférences explicites, mais l’interface d’entraînement ne peut pas rendre fiables des labels ambigus.

## Réserver l’évaluation et vérifier les limites

Séparez des paires et requêtes d’entraînement des tickets synthétiques réservés à l’évaluation. Variez les dates d’articles, omettez des détails d’offre et incluez des questions inoffensives ainsi que des demandes nécessitant une approbation humaine. Comparez la politique réglée à celle de départ sur ces cas. Vérifiez l’usage des sources, l’exactitude, l’incertitude, l’aide appropriée et les changements indésirables de refus ou de verbosité. La perte d’entraînement ou une meilleure préférence sur les paires d’entraînement ne prouve pas à elle seule le transfert à de nouveaux tickets.

Le DPO apprend hors ligne à partir de comparaisons déjà recueillies. Si les attentes changent, révisez les paires. Si ce sont les règles du produit qui changent, récupérez le nouvel article plutôt que de compter sur le DPO pour actualiser les connaissances du modèle.

## Choisir le DPO pour une cible stable

Choisissez le DPO si vous disposez de comparaisons cohérentes sur un comportement stable. Préférez le réglage supervisé pour apprendre par imitation de bonnes démonstrations. Envisagez le RLHF avec modèle de récompense si l’évaluation de nouvelles réponses pendant l’entraînement justifie la complexité supplémentaire.

## À retenir

- Le DPO utilise des paires choisie/rejetée par requête pour mettre à jour une politique par rapport à une référence.
- Les paires de préférences ne sont ni des démonstrations, ni des scores de récompense, ni un modèle de récompense entraîné séparément.
- Réservez des tickets synthétiques et vérifiez le transfert, les sources et les changements de comportement indésirables.
