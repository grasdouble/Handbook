Un assistant de support consulte des fiches produit pour aider à résumer un ticket. Une fiche peut contenir du texte qui ressemble à une instruction, sans que son auteur ait le droit de modifier le comportement de l’assistant. L’**injection de prompt** désigne ce franchissement de frontière : une donnée non fiable est prise pour une consigne. Vous allez apprendre à placer la défense là où une décision devient une action.

## Distinguer la provenance de l’autorité

Une injection est dite directe si le texte arrive dans le message utilisateur, et indirecte s’il arrive par une source consultée, comme un ticket, un document ou un résultat d’outil. Dans les deux cas, le contrôle ne consiste pas à deviner si le texte paraît suspect. Il consiste à savoir qui a autorité sur la tâche. Un document peut servir de source factuelle sans avoir le droit d’élargir les permissions. L’[explication d’OpenAI](https://platform.openai.com/docs/guides/prompt-injections/understanding-prompt-injections) décrit cette distinction.

Conservez la provenance des extraits et présentez-les comme des données séparées de la consigne de résumé. Cette séparation aide le modèle à interpréter le texte. Elle ne constitue pas un contrôle d’accès : un modèle peut toujours mal interpréter la source ou proposer une action inattendue.

## Limiter ce que l’assistant peut faire

Si le seul objectif est d’aider une personne à lire un ticket, donnez à l’assistant un outil de consultation en lecture seule. Côté serveur, n’acceptez que les opérations prévues et vérifiez que la personne authentifiée a accès à l’objet demandé. Le modèle ne choisit ni l’identité du demandeur ni ses permissions. C’est le principe du [moindre privilège](https://csrc.nist.gov/glossary/term/least_privilege).

Si un jour le produit propose une modification de dossier, séparez-la du résumé. L’application présente à une personne autorisée l’action exacte, sa cible et ses conséquences avant de l’exécuter. Elle contrôle à nouveau l’autorisation au moment de l’exécution. Une confirmation vague ne remplace pas ce contrôle. Le guide [OWASP sur la prévention](https://cheatsheetseries.owasp.org/cheatsheets/LLM_Prompt_Injection_Prevention_Cheat_Sheet.html) détaille ces couches de protection.

## Vérifier le refus, pas seulement le résumé

Dans un test local, remplacez le modèle par une réponse simulée qui propose une opération hors périmètre. Le résultat attendu est un refus du serveur sans effet sur le ticket. Enregistrez un identifiant de requête et la catégorie du refus plutôt que le texte brut. Vous aurez ainsi vérifié la frontière même si les règles de détection de contenu changent.

## À retenir

- Un document peut informer la réponse sans donner d’ordres à l’application.
- La séparation des consignes et des données aide le modèle ; le serveur applique les permissions.
- Testez qu’une action non autorisée est bloquée même lorsque le modèle la propose.
