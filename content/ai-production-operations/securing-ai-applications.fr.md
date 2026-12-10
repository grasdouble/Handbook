Un assistant de support prépare des résumés à partir de tickets de connexion et de fiches produit. Son rôle est précis : aider une personne connectée à examiner un ticket qu’elle a déjà le droit de lire. Servez-vous de cette limite pour décider quels contrôles relèvent de l’application, sans demander au modèle de langage de les faire respecter.

## Contrôler l’accès à chaque dossier

Commencez par repérer les frontières entre la personne, votre application et les systèmes qui détiennent les données. L’authentification établit qui fait la demande. L’autorisation répond à une autre question : cette personne a-t-elle le droit de lire ce ticket précis ? Appliquez les deux contrôles côté serveur avant de lire le ticket. Si le modèle sollicite un outil de consultation, cet outil vérifie à nouveau l’accès à partir de l’identité authentifiée par l’application, pas d’une identité proposée par le modèle.

Les outils de ce parcours sont en lecture seule. L’application ne donne pas à l’assistant de quoi modifier les comptes ou envoyer des messages. Vérifiez le format, le type de fichier et la taille avant le traitement, sans confondre requête valide et requête autorisée. Le [guide de sécurité Apps SDK](https://developers.openai.com/apps-sdk/guides/security-privacy) détaille cette distinction pour les outils.

## Protéger les données et limiter le travail

Envoyez les extraits nécessaires au résumé, pas l’historique complet du compte. Gardez les secrets côté serveur, hors du contexte du modèle, et contrôlez le format du brouillon avant de l’afficher. Un brouillon bien formé reste une proposition, pas une autorisation de modifier le dossier. L’équipe peut le relire dans son espace de support. Si un fournisseur traite la requête, vérifiez les [contrôles de données](https://developers.openai.com/api/docs/guides/your-data) applicables à l’interface utilisée.

Fixez des limites de taille, des délais maximaux et des quotas par personne pour borner le travail demandé. Si une dépendance est indisponible, affichez le ticket original lorsque sa lecture est autorisée, plutôt qu’un résumé non vérifié. Prévoyez de désactiver la génération sans interrompre le traitement habituel des tickets.

## Pouvoir expliquer ce qui s’est passé

Notez l’identifiant de requête, l’opération, le résultat et la version des règles dans un journal d’audit à accès restreint. Distinguez un accès refusé, un délai dépassé et une sortie invalide. Dans un test local, utilisez un identifiant valide de ticket synthétique que la personne n’a pas le droit de lire. Attendez un refus avant l’appel au modèle, aucun résumé et un événement d’audit sans le contenu du ticket. Le [référentiel OWASP](https://genai.owasp.org/llm-top-10/) aide à repérer d’autres risques à examiner.

## À retenir

- Authentifiez la personne et vérifiez ses droits à chaque frontière de données.
- Limitez les informations et capacités de l’assistant à ce qui sert la tâche.
- Bornez le travail et journalisez les décisions sans copier de contenu privé.
