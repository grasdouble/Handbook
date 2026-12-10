Cette leçon distingue la proposition d’appel structurée d’un modèle du contrat d’exécution des outils géré par l’application. Nous suivrons un assistant de support qui lit un ticket synthétique sur la connexion et des documents produit approuvés et datés, puis fournit un brouillon à vérifier par une personne.

## De la proposition au résultat

Cette leçon commence quand l’application reçoit une proposition. Le modèle n’appelle pas lui-même le service de recherche : l’application décide si la lecture est autorisée et associe la réponse à l’appel d’origine. Les fournisseurs utilisent des termes qui se recoupent : OpenAI parle de [function calling](https://developers.openai.com/api/docs/guides/function-calling), Anthropic de [`tool_use` et `tool_result`](https://docs.anthropic.com/en/docs/agents-and-tools/tool-use/how-tool-use-works), et [Gemini](https://ai.google.dev/gemini-api/docs/function-calling) associe un résultat à un appel par son identifiant.

Le contrat dépasse le schéma. Il définit les outils disponibles, les arguments acceptés, les droits de l’exécuteur, ce qui constitue un résultat valide et la façon d’arrêter le run. Une recherche documentaire pourrait accepter une courte requête et un nom de produit fixe. Son exécuteur utilise l’accès en lecture seule de la personne de support connectée et renvoie des identifiants de documents, leurs dates et des extraits pertinents — pas une connexion généraliste aux données.

## Maîtriser la boucle

À chaque tour du modèle, l’application reçoit soit une réponse finale, soit une ou plusieurs propositions d’appel. Avant toute exécution, une liste d’autorisations et un validateur de schéma refusent les noms inconnus et les arguments mal formés. Les droits sont contrôlés indépendamment de la sortie du modèle. Chaque lecture autorisée est limitée dans le temps et dans le volume des résultats ; l’application consigne l’identifiant d’appel, l’outil choisi, les identifiants de résultats et l’issue. Elle renvoie les résultats associés aux appels correspondants pour que le modèle conserve le bon contexte.

```mermaid
sequenceDiagram
  participant User as Agent de support
  participant App as Application
  participant Model as Modèle
  participant Check as Validateur
  participant Search as Recherche en lecture seule
  participant Log as Journal du run

  User->>App: Soumettre un ticket synthétique
  App->>Model: Envoyer ticket et définitions des outils
  loop Jusqu’au brouillon final ou à la limite de sauts
    Model-->>App: Réponse finale ou proposition d’appel
    alt Proposition de lecture reçue
      App->>Check: Vérifier nom, arguments et accès
      alt Requête autorisée
        Check-->>App: Autoriser la lecture
        App->>Search: Lancer la recherche autorisée
        Search-->>App: Extraits datés et identifiants
        App->>Log: Consigner appel et résultat
        App->>Model: Renvoyer le résultat avec l’identifiant d’appel
      else Requête refusée
        Check-->>App: Refuser la demande
        App->>Log: Consigner le refus
        App->>Model: Renvoyer le refus avec l’identifiant d’appel
      end
    else Aucun appel proposé
      App-->>User: Renvoyer un brouillon cité à vérifier
    end
  end
```
Cette séquence montre que l’application, et non le modèle, vérifie et exécute chaque lecture.

## S’arrêter sans risque

Limitez le nombre de tours du modèle et la durée totale afin qu’une recherche répétée ne continue pas indéfiniment. Si un appel est refusé, si la recherche échoue, si les preuves sont insuffisantes ou si la limite est atteinte, arrêtez-vous avec un état explicite et transmettez le ticket à une personne. Ne relancez pas sans fin et ne remplacez pas silencieusement l’outil par un outil plus large. Cet exemple ne comprend aucune opération d’écriture ou d’envoi : une personne doit confirmer toute modification importante d’un compte selon la procédure habituelle.

Le tool calling est utile lorsque le modèle a besoin d’un état récent ou doit choisir la lecture autorisée la plus pertinente. Si l’application connaît déjà la prochaine opération, un appel direct est plus simple. Pour vérifier une conception, suivez une proposition depuis son nom et ses arguments jusqu’aux contrôles d’accès, à l’exécution, à l’association du résultat, à la journalisation et à la décision d’arrêt. Chaque étape fait partie du contrat de l’application.

## À retenir

- Associez chaque résultat ou refus à la proposition d’origine, même si plusieurs arrivent ensemble.
- Validez, autorisez, limitez et consignez chaque opération hors du modèle.
- Gardez ici des outils en lecture seule et confiez les changements importants à une personne.
