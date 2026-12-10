
Le pré-entraînement donne au modèle une large exposition statistique au langage ; il ne lui apprend ni une politique de support fiable ni la garantie qu’une information est à jour. L’objectif de cette leçon est de reconnaître un manque d’exposition au langage métier, au lieu de demander à l’entraînement de réparer des connaissances absentes ou périmées.

## Ce que le pré-entraînement apprend

Pendant le pré-entraînement, le modèle apprend à prédire du texte à partir d’un vaste corpus. L’objectif de prédiction du token suivant décrit dans [GPT-3](https://arxiv.org/abs/2005.14165) développe des motifs généraux de vocabulaire, de grammaire, de style et d’associations. Cela peut faciliter l’adaptation ultérieure si le langage d’un métier est peu représenté, mais produire une phrase plausible ne revient pas à vérifier un fait. Rien ne garantit que la politique mémorisée soit récente, réutilisable sous licence ou vraie.

L’étude [Chinchilla](https://arxiv.org/abs/2203.15556) met également en garde contre l’idée qu’un plus grand nombre de paramètres suffit : les résultats dépendent de l’équilibre entre taille du modèle, données et calcul. [BloombergGPT](https://arxiv.org/abs/2303.17564) illustre une approche orientée métier, mais ne justifie pas d’injecter des dossiers de support privés dans un corpus général.

## Un exemple de support

Imaginez un assistant interne qui aide l’équipe à répondre à un ticket synthétique de connexion. Un article produit daté indique que le SSO est disponible avec l’offre Enterprise ; un ticket en lecture seule indique que la personne a Pro. Le pré-entraînement sur du texte général peut aider le modèle à comprendre des termes comme SSO, offre et connexion. Il ne peut pas établir si l’article est encore à jour, déterminer si cet espace de travail précis est admissible, ni autoriser un changement d’offre.

Au moment de répondre, l’assistant doit recevoir l’article approuvé et daté comme contexte, mentionner sa date et traiter le ticket en lecture seule. Une personne confirme tout changement important. Si le modèle ne comprend pas le vocabulaire métier même avec un contexte fiable, le manque d’exposition linguistique est plausible. S’il connaît les termes mais ignore l’article ou fait une promesse sans preuve, le problème relève plutôt du comportement ou de l’ancrage dans les sources.

## Évaluer l’exposition sans divulguer la réponse

Pour étudier l’adaptation à un domaine, utilisez seulement des textes autorisés et approuvés pour l’entraînement. Préférez des données synthétiques ou correctement désidentifiées ; limitez leur conservation, supprimez les secrets et dédupliquez-les. [Carlini et ses collègues](https://arxiv.org/abs/2012.07805) montrent pourquoi la mémorisation et l’extraction méritent une attention particulière. Gardez un jeu d’évaluation hors entraînement et vérifiez à la fois le langage métier et les capacités générales afin qu’un gain étroit ne masque pas une régression.

La perplexité peut indiquer qu’un modèle prédit plus facilement un texte réservé, mais elle ne prouve pas que ses réponses de support sont exactes ou sûres. Comparez les résultats de tâche sur des tickets synthétiques réservés, avec les mêmes références datées, et demandez à des personnes de contrôler l’usage des sources, l’incertitude et l’absence d’action sur le ticket. Si le manque concerne les faits à jour, récupérer les documents approuvés au moment de la réponse est souvent plus direct que de tenter de les stocker dans les poids ; voir [RAG](https://arxiv.org/abs/2005.11401) et le [guide Transformers sur les modèles de langage](https://huggingface.co/docs/transformers/en/tasks/language_modeling).

## Choisir la bonne étape

Le pré-entraînement est un moyen coûteux d’améliorer l’exposition générale au langage, pas un raccourci pour modifier le format des réponses ou imposer une validation humaine. Pour ces objectifs de comportement, le fine-tuning supervisé peut enseigner un motif récurrent ; les méthodes par préférences ciblent le choix entre plusieurs réponses. Aucune ne rend actuelle une connaissance produit périmée. Les travaux [InstructGPT](https://arxiv.org/abs/2203.02155) illustrent un entraînement ultérieur par instructions et préférences, distinct du pré-entraînement général.

Avant de financer un pré-entraînement métier, demandez-vous si des données approuvées peuvent combler un manque de langage mesuré et si la récupération de documents, le prompting ou une adaptation supervisée plus légère répondraient au vrai besoin. Si la réponse est incertaine, définissez d’abord un test réservé et comparez les options moins coûteuses.

## À retenir

- Le pré-entraînement apprend des motifs généraux du texte, pas une politique produit à jour.
- Utilisez des données approuvées et des évaluations de tâches réservées ; la perplexité ne suffit pas.
- Récupérez les faits datés et confiez les changements importants à une personne.
