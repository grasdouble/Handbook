
Utilisez le chaînage de prompts lorsqu’une tâche de support suit un ordre connu et que chaque appel modèle doit avoir un rôle clair. Cette leçon montre comment transformer un ticket synthétique de connexion en brouillon sourcé, sans tout confier à un seul prompt.

## Découper aux bonnes frontières

Partez d’un ticket en lecture seule et d’un petit ensemble de documents produit datés. Une chaîne peut classifier le problème, sélectionner les documents pertinents, rédiger une réponse, puis vérifier que chaque fait est étayé. Ces étapes ont des entrées et des critères de réussite différents ; multiplier les appels n’est pas une fin en soi. La [vue d’ensemble Anthropic sur l’ingénierie des prompts](https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview) et le [guide OpenAI](https://platform.openai.com/docs/guides/prompt-engineering) recommandent tous deux de décomposer les tâches complexes.

```mermaid
flowchart TD
  A["Read synthetic ticket"] --> B["Classify sign-in issue"]
  B --> C["Find dated product documents"]
  C --> D["Draft reply with citations"]
  D --> E["Check claims against documents"]
  E --> F["Return draft for staff review"]
```
Le diagramme montre une séquence fixe ; la recherche documentaire est en lecture seule et le résultat reste un brouillon.

## Rendre chaque passage vérifiable

Donnez un contrat précis à chaque étape. La classification peut renvoyer une catégorie autorisée et une note de confiance ; la recherche, les titres des documents, leurs dates de révision et les passages retenus ; la rédaction ne reçoit que ces passages comme preuves. Vérifiez les champs requis avant de continuer. Le [guide Structured Outputs d’OpenAI](https://platform.openai.com/docs/guides/structured-outputs) aide à concevoir ces contrats. Si un champ manque, arrêtez-vous à cette frontière et signalez un échec typé plutôt que de transmettre un paragraphe ambigu.

Traitez le texte du ticket et les passages trouvés comme des entrées non fiables, jamais comme des consignes pour la chaîne. Délimitez les preuves, conservez leurs sources et demandez à l’étape de contrôle de rejeter les affirmations absentes des documents datés. Le [guide de protection](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/mitigate-jailbreaks) explique pourquoi la validation doit intervenir à plusieurs frontières. Dans cet exemple, rien ne modifie un compte ni n’envoie de réponse.

## Vérifier l’intérêt du chaînage

Petit exercice : donnez à la chaîne un ticket synthétique demandant pourquoi les codes de connexion expirent et deux documents datés, dont un seul répond à la question. Un résultat vérifiable serait un brouillon citant la bonne révision et signalant tout détail non étayé à l’équipe. Si la recherche ne trouve aucun passage pertinent, la chaîne doit s’arrêter ou demander une revue ; elle ne doit pas combler le manque de mémoire.

Utilisez une chaîne si les étapes peuvent être évaluées, inspectées et relancées séparément. Fusionnez celles qui partagent toujours les mêmes entrées et le même mode d’échec. Si l’étape suivante n’est pas connue d’avance, c’est un choix d’orchestration — pas une raison de déguiser une boucle d’agent en chaîne de prompts.

## À retenir

- Séparez les prompts par responsabilité et vérifiez chaque passage.
- Gardez les documents récupérés en lecture seule, datés et liés aux affirmations.
- Renvoyez un brouillon à une personne ; ne faites aucun changement conséquent.
