Pour résumer un ticket de connexion, un assistant a besoin du symptôme, des tentatives déjà faites et de leur résultat. Il n’a généralement pas besoin de l’adresse du client, d’une pièce jointe ni d’un identifiant de compte. Cette leçon montre comment suivre les données qui lui sont confiées, réduire ce qu’il reçoit et vérifier où le reste peut subsister.

## Suivre le trajet des données

Partez d’un ticket synthétique. Notez où le texte passe : formulaire, serveur de l’application, éventuel outil de recherche, modèle, traces de diagnostic, puis réponse affichée. Pour chaque étape, posez trois questions : qui peut lire la donnée, combien de temps elle reste disponible et qui peut la supprimer ? Les journaux et sauvegardes comptent autant que la requête principale.

Une API externe ajoute une frontière : les données quittent l’environnement que votre équipe contrôle directement. Lisez les conditions applicables au produit, au compte et aux fonctions activées, par exemple les [contrôles de données de l’API OpenAI](https://platform.openai.com/docs/guides/your-data). Une absence d’usage pour l’entraînement ne garantit ni une absence de stockage ni une durée de conservation nulle. L’exécution locale réduit certains transferts ; elle ne dispense pas de protéger les accès, traces et sauvegardes.

## Minimiser avant d’envoyer

Au lieu de transmettre le champ libre entier, construisez une entrée à partir des champs utiles : « Connexion refusée. Deux réinitialisations demandées. Les e-mails arrivent. Le nouveau mot de passe est refusé. » Écartez les pièces jointes non nécessaires et ne transmettez ni secret ni jeton de réinitialisation. Si l’équipe doit retrouver le ticket, gardez sa référence dans le système de support quand le modèle n’en a pas besoin.

Remplacer un identifiant par un code peut rendre une sortie moins révélatrice, mais ne rend pas forcément le dossier anonyme. Si une table permet de retrouver la personne, il peut s’agir d’une pseudonymisation. Le chiffrement en transit et au stockage protège la donnée contre certains accès ; il ne remplace ni sa suppression ni l’autorisation de la lire après déchiffrement.

## Vérifier aussi les traces

Envoyez un ticket de test qui contient un identifiant synthétique marqué et un symptôme utile. Vérifiez que le symptôme survit dans le résumé, mais que l’identifiant n’apparaît ni dans l’entrée envoyée au modèle ni dans les journaux ordinaires. Conservez plutôt un identifiant de requête et un code d’état. Si un mode de diagnostic nécessite davantage de détails, limitez-en l’accès, activez-le pour une durée courte et définissez la suppression avant de l’utiliser.

## À retenir

- Cartographiez l’accès, la conservation et la suppression à chaque étape, y compris hors du modèle.
- Transmettez les faits nécessaires à la tâche plutôt que le ticket complet.
- Vérifiez la minimisation avec un dossier synthétique ; chiffrement, pseudonymisation et suppression répondent à des besoins différents.
