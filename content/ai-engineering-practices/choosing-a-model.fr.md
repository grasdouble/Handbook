Choisissez un modèle en vérifiant s'il atteint le niveau de qualité attendu pour une tâche de support, et non en devinant quel nom serait « le meilleur ». Ici, un assistant interne prépare une réponse sur la connexion à partir d'un guide daté et d'un ticket synthétique en lecture seule ; une personne relit le brouillon et confirme tout changement important.

## Définissez la tâche avant de comparer

Délimitez la tâche pour pouvoir la noter. Par exemple : repérer le passage pertinent dans le guide fictif « Guide de récupération de connexion, 2026-10-01 », le résumer en termes simples, citer la révision du guide et signaler si le ticket manque d'informations. L'assistant ne réinitialise pas les identifiants et ne modifie pas les paramètres du compte. Préparez quelques tickets synthétiques représentatifs : une question courante, une demande ambiguë, une source absente et un document périmé. Remplacez noms, e-mails, jetons et identifiants de compte par des valeurs inventées.

Rédigez les critères d'acceptation avant les comparaisons. Une grille utile peut vérifier que le brouillon correspond au passage cité, n'ajoute pas d'étapes non documentées, signale l'incertitude et respecte le format demandé. Demandez à une personne de qualifier les erreurs importantes au lieu de vous fier à un score global unique. Vous définissez ainsi ce qui est « assez bon » pour le produit, plutôt que d'emprunter un classement public comme exigence produit.

## Comparez les compromis avec des éléments concrets

Faites traiter les mêmes exemples par les modèles candidats, avec le même prompt et les mêmes passages récupérés. Notez la qualité de la tâche, la cohérence des sorties, le délai de réponse et le prix à partir des informations du fournisseur et de vos propres observations contrôlées ; ne supposez pas qu'un modèle est toujours plus rapide ou moins cher quel que soit le flux. Le [guide OpenAI sur la latence](https://platform.openai.com/docs/guides/latency-optimization) donne des facteurs à mesurer, pas une prédiction pour votre flux. Tenez compte du coût d'un brouillon erroné. Une préférence de formulation peu risquée peut tolérer un modèle moins capable ; une réponse qui peut induire le personnel en erreur sur la récupération d'un compte nécessite une revue plus stricte et une décision humaine.

Les catalogues publics aident à établir une liste de candidats : la [présentation des modèles Anthropic](https://docs.anthropic.com/en/docs/about-claude/models/overview) explique ses familles, et [Hugging Face Models](https://huggingface.co/models) permet d'explorer les modèles à poids ouverts et leurs licences. Ces pages ne déterminent pas si un candidat convient à votre tâche. Le [guide d'évaluation OpenAI](https://platform.openai.com/docs/guides/evals) est une référence utile pour évaluer des sorties selon des critères explicites ; gardez des exemples représentatifs du parcours visé.

## Faites un choix réversible

Choisissez le candidat le moins coûteux qui respecte les critères de qualité et de revue dans la comparaison que vous avez réellement effectuée. Rendez le modèle et la version du prompt visibles dans les diagnostics internes, sans conserver le texte des tickets. Si aucun candidat ne convient, réduisez la portée de la tâche, améliorez la recherche ou orientez davantage de cas vers le personnel au lieu d'abaisser discrètement le niveau attendu. Relancez les mêmes exemples lorsque le modèle, le prompt ou la logique de sélection des sources change, puis examinez les échecs avant le déploiement.

Cette leçon concerne la capacité du modèle et son adéquation à la tâche. Le lieu d'exécution — API hébergée ou infrastructure que vous exploitez — est une décision distincte qui engage les règles de données et les responsabilités opérationnelles. Le choix du modèle ne vous autorise pas à envoyer de vrais tickets à un service : prévoyez le caviardage et vérifiez d'abord le parcours de données approuvé par votre organisation.

## À retenir

- Définissez la tâche et le niveau de revue avant de comparer les noms de modèles.
- Comparez les candidats sur les mêmes exemples synthétiques et consignez les compromis.
- Séparez le choix du modèle du lieu où il est hébergé.