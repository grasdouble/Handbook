Cette leçon vous aide à choisir entre un agent IA et un workflow fixe pour une tâche de support. Nous suivrons un assistant interne qui lit une documentation datée sur la connexion et un ticket synthétique, puis rédige une réponse destinée à une personne qui la vérifiera.

## Reconnaître la boucle

Un agent IA est une boucle pilotée par un modèle : le modèle observe l’état courant, propose une étape suivante et utilise son résultat pour décider quoi faire ensuite. Un chat avec outils qui répond une seule fois sans agir n’est pas nécessairement un agent. Et tout processus en plusieurs étapes n’est pas agentique : un workflow peut suivre une séquence fixe écrite par l’équipe de développement. La distinction utile est de savoir si l’étape suivante est choisie en fonction de la situation.

Dans notre exemple, un workflow fixe pourrait toujours chercher le guide de connexion, comparer l’erreur indiquée dans le ticket et rédiger une réponse. Un agent pourrait décider qu’il lui faut aussi le guide de récupération de compte après avoir vu le premier résultat. Le [guide d’Anthropic sur les agents efficaces](https://www.anthropic.com/engineering/building-effective-agents) compare workflows et agents ; le [guide d’exécution d’OpenAI](https://platform.openai.com/docs/guides/agents/running-agents) décrit la boucle entre modèle, outil et résultat.

## Garder les actions dans une limite

La proposition du modèle ne vaut pas autorisation. L’application décide des outils disponibles, vérifie chaque demande et exécute une opération autorisée avec les droits de la personne concernée. Dans cette leçon, l’assistant peut rechercher dans un ensemble en lecture seule de documents produit datés et consulter un ticket synthétique. Il peut fournir un brouillon, mais ne peut ni modifier un compte, ni envoyer un message, ni changer un dossier de support. Une personne confirme toute modification importante d’un compte selon la procédure habituelle.

Donnez à la boucle une règle d’arrêt, par exemple : « le guide cité explique l’erreur signalée », ainsi qu’un petit budget d’actions et de temps. Si les preuves manquent, si les sources se contredisent ou si une limite est atteinte, arrêtez-vous et demandez l’aide d’une personne au lieu d’inventer la suite. Consignez la question, l’outil choisi, les identifiants des résultats et la raison de l’arrêt pour permettre une revue. Le [guide d’observabilité d’OpenAI](https://platform.openai.com/docs/guides/agents/integrations-observability) et ses [conseils sur les validations](https://platform.openai.com/docs/guides/agents/guardrails-approvals) traitent de ces enjeux opérationnels.

## Choisir la forme la plus simple

Préférez un workflow ordinaire si les mêmes étapes connues conviennent à chaque demande, si le délai doit être prévisible ou si même un brouillon ne peut pas être vérifié. Utilisez un agent seulement lorsque la prochaine recherche utile dépend des éléments qui viennent d’être obtenus. Commencez par un objectif étroit et des outils en lecture seule ; n’élargissez le périmètre que si une évaluation révèle un besoin réel.

Par exemple, « trouver la consigne de connexion datée correspondant à ce ticket synthétique et rédiger une réponse avec citation » est limité. « Résoudre tous les problèmes de connexion » ne l’est pas : cette formulation masque les vérifications d’identité, les modifications de compte et les résultats incertains. Réservez ces décisions à une personne qualifiée. Une bonne question de revue consiste à vérifier que chaque étape possible est compréhensible, autorisée et réversible avant que le modèle ne la propose.

## À retenir

- Un agent choisit les étapes dans une boucle pilotée par modèle ; un workflow suit un chemin fixe.
- Les outils et les règles d’arrêt, pas un prompt, définissent les limites.
- Commencez par des preuves en lecture seule et un brouillon relu par une personne.
