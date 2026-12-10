Cette leçon vous aide à transformer une idée de fonctionnalité IA en une évolution produit limitée et exploitable. Prenons un assistant interne qui prépare des réponses aux demandes de connexion à partir d'une documentation datée et d'un ticket synthétique en lecture seule ; une personne confirme tout changement important.

## Définissez un résultat limité

Décrivez une interaction réussie avant de choisir un modèle ou un framework. Pour cet assistant, l'objectif est de rédiger une réponse concise, de citer le guide de connexion applicable et de signaler les incertitudes. Il ne réinitialise pas les identifiants, ne modifie pas les paramètres d'un compte et ne décide pas qui est autorisé. Ces limites rendent l'objectif vérifiable : le brouillon utilise le guide fourni, n'invente pas de règle et demande une revue lorsque le cas est ambigu.

Utilisez un document fictif daté, par exemple « Guide de récupération de connexion, 2026-10-01 », et un ticket de test tel que `TKT-SYN-014`. Remplacez les noms, adresses e-mail, jetons et identifiants de compte par des valeurs synthétiques avant leur insertion dans un prompt ou un système d'observabilité. Un flux réaliste ne nécessite pas de données client réelles.

## Séparez le produit de ses dépendances

L'application destinée au personnel doit rester responsable de l'identité, des autorisations, du consentement et de l'étape de revue finale. Un composant de recherche peut fournir uniquement les documents autorisés pour cette tâche, avec leur titre et leur date de révision. Un adaptateur de modèle peut envoyer le contexte minimal et caviardé au modèle choisi, puis renvoyer un brouillon et ses sources. Le code applicatif valide ce résultat et l'affiche ; il ne traite pas le texte généré comme une autorisation d'agir.

Cette séparation est plus utile que des appels propres à chaque fournisseur dispersés dans les écrans et les règles métier. Elle rend aussi les échecs visibles : une documentation manquante peut produire un état clair « revue nécessaire » plutôt qu'une réponse inventée. Si un flux ultérieur propose un changement important de compte, une personne doit examiner la proposition et la confirmer explicitement dans le parcours produit habituel et autorisé. Le modèle ne reçoit aucun outil capable de modifier un compte. Les formats des fournisseurs diffèrent : l'[API Responses d'OpenAI](https://platform.openai.com/docs/guides/responses-vs-chat-completions) et le [guide Anthropic sur l'utilisation des outils](https://docs.anthropic.com/en/docs/agents-and-tools/tool-use/overview) illustrent l'intérêt d'isoler ces sémantiques dans un adaptateur.

## Comparez les évolutions

Conservez quelques cas synthétiques couvrant des questions de connexion courantes, des consignes périmées, des sources absentes et des demandes ambiguës. Pour chaque changement, formulez la question évaluée : un nouveau prompt améliore-t-il les brouillons fondés sur les sources sans affaiblir l'étape de revue ? Réutilisez les mêmes exemples pour comparer les versions et inspectez les sorties en plus d'un score global. Une modification de prompt, une mise à jour de la recherche et un changement de modèle sont des variables distinctes ; les changer ensemble rend le résultat difficile à expliquer. Le [guide OpenAI Evals](https://platform.openai.com/docs/guides/evals) est une référence utile pour comparer selon des critères explicites.

Pour une première fonctionnalité, choisissez l'architecture la plus simple qui répond aux besoins convenus en matière de produit et de confidentialité. N'ajoutez une passerelle, un second modèle ou un traçage élaboré que si une exigence formulée le justifie. Gardez un moyen de désactiver la génération de brouillons et de revenir au processus manuel documenté. La préparation à l'exploitation ne promet pas une réponse toujours rapide ou correcte ; elle permet de repérer l'incertitude, de protéger les données et de rétablir un fonctionnement sûr.

## À retenir

- Définissez un résultat utilisateur et les actions que l'assistant ne doit jamais effectuer.
- Gardez l'identité, les autorisations et la confirmation dans l'application, pas dans le texte généré.
- Utilisez des exemples synthétiques pour comparer un changement à la fois.