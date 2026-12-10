Lorsqu'un brouillon de réponse est déroutant, un log structuré doit indiquer ce que l'application a tenté sans recopier le ticket dans chaque système de diagnostic. Cette leçon utilise un ticket synthétique de connexion en lecture seule et un guide daté ; l'objectif est de consigner des événements utiles tout en protégeant la personne décrite dans un ticket réel.

## Consignez des événements, pas des conversations

Un log est un événement horodaté, par exemple un résultat de recherche, une tentative de modèle ou un échec de validation. Contrairement à une trace, une entrée de log ne raconte pas à elle seule toute la relation parent-enfant d'une requête. Contrairement à une métrique, elle n'est pas un agrégat de nombreuses requêtes. Le [modèle de logs OpenTelemetry](https://opentelemetry.io/docs/concepts/signals/logs/) décrit ce signal commun ; les [conventions sémantiques GenAI](https://opentelemetry.io/docs/specs/semconv/gen-ai/) proposent un vocabulaire utile pour les attributs IA, mais vérifiez leur statut actuel avant de considérer les noms comme stables.

Pour chaque tentative de modèle, consignez un identifiant opaque de requête ou de trace, le service et l'environnement, le modèle demandé, le statut de la réponse, la durée, le résultat des retries ou du fallback et, si disponibles, les nombres de tokens reportés par le fournisseur. Pour la recherche, consignez l'identifiant et la date de révision du document, pas son texte. Pour la validation, consignez une catégorie telle que `missing_source` ou `needs_review`, et non une copie de la sortie. Ces champs aident à différencier un guide manquant d'un appel modèle en échec tout en gardant un enregistrement utile au support.

## Caviardez avant l'envoi vers un système

Ne placez pas les tickets bruts, les prompts complets, les réponses générées, les identifiants d'authentification, les adresses e-mail ou les identifiants de compte dans les logs courants. Un aperçu simplement tronqué en nombre de caractères n'est pas un caviardage : il peut conserver des détails sensibles et couper la partie utile tout en gardant un secret. Retirez ou remplacez plutôt les champs sensibles avant de construire le prompt et consignez uniquement des métadonnées approuvées, par exemple si le caviardage a eu lieu et combien de champs ont été supprimés. Un hash de texte prévisible ou sensible peut encore être deviné ; ne le considérez pas comme une anonymisation.

La [fiche OWASP sur la journalisation](https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html) fournit une checklist utile pour limiter les données sensibles et les accès. Définissez la conservation et les droits d'accès, restreignez les exports de diagnostic et testez le caviardage avec des valeurs synthétiques. Appliquez cette règle aux retries et aux échecs, car les messages d'erreur peuvent contenir des fragments de requête. Les interfaces comme [Langfuse](https://langfuse.com/docs) facilitent l'inspection, mais doivent respecter les mêmes règles que les autres destinations.

## Rendez l'événement exploitable

Supposons que le personnel signale qu'un brouillon cite la mauvaise édition du guide fictif « Guide de récupération de connexion, 2026-10-01 ». Un événement sûr peut montrer l'identifiant opaque de requête, la révision sélectionnée, le statut de tentative du modèle et la catégorie de validation `source_mismatch`. La trace montrera ensuite le lien entre ces étapes ; les métriques indiqueront si cette catégorie progresse sur plusieurs requêtes. Utilisez des identifiants non directement identifiants et limités au périmètre nécessaire ; ne reliez à des dossiers restreints qu'au moyen des contrôles d'accès approuvés lorsqu'une enquête le justifie réellement.

Relisez un événement avec les équipes support et sécurité. Peuvent-elles trouver l'étape en échec et l'action suivante sans voir le contenu du ticket ? Sinon, ajoutez un statut ou une catégorie d'erreur sans élargir le log au texte brut.

## À retenir

- Les logs consignent des événements ; les traces relient les étapes et les métriques agrègent le comportement.
- Réduisez les champs et caviardez avant prompts, logs, traces et exports de diagnostic.
- Considérez les hashes et aperçus tronqués comme sensibles tant que le contraire n'est pas démontré.