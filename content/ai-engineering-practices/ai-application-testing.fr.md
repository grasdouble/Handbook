Une stratégie de test IA doit prouver ce que l'application maîtrise, même si la formulation générée varie. Cette leçon utilise un assistant interne pour les demandes de connexion, un guide daté et un ticket synthétique en lecture seule. L'assistant prépare un texte ; une personne le relit et confirme tout changement important de compte dans le parcours autorisé existant.

## Testez les garanties produit de façon déterministe

Commencez par les contrats applicatifs habituels : la personne du support connectée ne voit que les ressources autorisées, la recherche renvoie la révision attendue du guide, les champs de sortie requis sont valides et un brouillon ne peut pas modifier un compte. [JSON Schema](https://json-schema.org/overview/what-is-jsonschema) peut décrire la forme d'une réponse structurée, mais la conformité au schéma ne prouve pas à elle seule que la réponse est juste. Gardez les contrôles d'autorisation métier et de confirmation dans le code applicatif.

Utilisez une fixture synthétique telle que `TKT-SYN-014`, un guide fictif « Guide de récupération de connexion, 2026-10-01 » et une réponse modèle contrôlée ou simulée. Un test déterministe peut soumettre ce ticket, vérifier que la bonne révision apparaît et affirmer que le point d'accès de modification du compte n'a pas été appelé. Un autre cas peut omettre le guide et exiger un état « revue nécessaire ». Vérifiez aussi que les noms, e-mails, identifiants et identifiants de compte sont remplacés avant les requêtes modèle et exclus des logs. N'envoyez pas de données client réelles à un fournisseur de test pour rendre le test artificiellement réaliste.

## Placez chaque contrôle au bon niveau

Les tests unitaires et d'intégration conviennent aux règles d'autorisation, au caviardage, aux filtres de recherche, à la validation des réponses et à l'état de confirmation. Les tests navigateur avec [Playwright](https://playwright.dev/docs/intro) peuvent vérifier le contrat visible : le brouillon cite son guide, le contrôle de revue est présent et aucune requête importante n'est envoyée avant la confirmation du personnel. Simulez le modèle et le service de tickets pour que le test soit répétable et que les effets de bord restent locaux. Vérifiez l'état obtenu et l'action bloquée, pas un paragraphe exact de prose générée.

Un stub modèle fixe vérifie les contrats applicatifs, pas la qualité ouverte des réponses. Pour examiner une réponse selon son usage et ses preuves, consultez la leçon publiée [Évaluer une réponse d’IA](https://handbook.grasdouble.fr/llm-evaluation-limits/how-to-evaluate-an-ai-response/). Relancer les évaluations quand le système évolue relève du cycle d’évaluation continue, pas d’une assertion de test déterministe. Une instrumentation telle qu’[OpenTelemetry](https://opentelemetry.io/docs/specs/semconv/gen-ai/) aide au diagnostic, mais une trace n’est pas une assertion de test.

## Rendez les échecs reproductibles et sûrs

Pour chaque bug, conservez une fixture synthétique minimale qui reproduit le comportement concerné, puis ajoutez une assertion déterministe au niveau responsable de la garantie. Gardez les entrées de test sans données personnelles réelles et assurez-vous que l'environnement de test ne peut pas atteindre les systèmes de tickets ou de comptes de production. Si un test navigateur échoue, son rapport doit nommer le contrat violé — source erronée, revue absente ou action tentée — sans afficher les prompts ni le contenu du ticket.

Une suite solide ne promet pas que chaque réponse modèle sera identique. Gardez ses assertions liées aux garanties gérées par l’application : un test réussi confirme ces contrats, pas l’exactitude ni l’utilité de chaque réponse générée.

## À retenir

- Testez de façon déterministe les autorisations, le caviardage, la validation et la confirmation gérés par l'application.
- Simulez les modèles et services ; ne dépendez pas de données client réelles.
- Évaluez séparément la qualité variable des réponses et les contrats produit.