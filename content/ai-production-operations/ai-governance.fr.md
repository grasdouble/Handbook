Une équipe veut déployer un assistant qui prépare des résumés de tickets de connexion. Le pilote fonctionne, mais qui peut autoriser son extension, choisir les données accessibles et arrêter le service en cas d’incident ? La **gouvernance de l’IA** attribue ces décisions à des personnes identifiées et consigne les éléments sur lesquels elles s’appuient. Vous allez préparer une décision de mise en service que d’autres pourront vérifier.

## Définir l’usage et ses limites

Écrivez le but et sa limite en une phrase : « Préparer des résumés de tickets de connexion déjà visibles par l’équipe pilote, sans envoyer de réponse ni modifier de compte. » Indiquez les catégories de données, la configuration du modèle et le groupe autorisé. La personne responsable du produit répond de l’usage et de ses effets ; les personnes chargées de la sécurité et de la confidentialité vérifient les contrôles. Nommez aussi qui peut suspendre la fonctionnalité et qui peut autoriser sa réactivation.

Une validation interne ne remplace pas les obligations externes. Le [règlement européen sur l’IA](https://eur-lex.europa.eu/eli/reg/2024/1689/oj/eng) prévoit différentes obligations selon, entre autres, l’usage du système et le rôle de l’organisation. Le [cadre de gestion des risques du NIST](https://www.nist.gov/itl/ai-risk-management-framework) est volontaire et aide à organiser ce travail. Déterminez ce qui s’applique avant le lancement plutôt que de supposer qu’une seule revue suffit.

## Appuyer l’autorisation sur des résultats

Fixez les critères avant le déploiement. Vérifiez que seules les fiches synthétiques autorisées sont accessibles et que les personnes qui relisent repèrent les résumés qui inventent une cause. Notez les versions du modèle, du prompt et du jeu d’évaluation, les résultats, la date et le nom de la personne qui donne son accord. Référencez les preuves sans copier de tickets bruts dans le dossier. Le [profil du NIST consacré à l’IA générative](https://doi.org/10.6028/NIST.AI.600-1) donne d’autres exemples de documentation et de surveillance.

## Savoir quand revoir la décision

Fixez une date de revue et des déclencheurs précis. Changer d’interface si elle modifie la conservation des données, ou passer du brouillon à l’envoi, sort du périmètre approuvé. Suspendez ce changement jusqu’à ce que les responsables examinent le nouvel usage. Pour la version en place, exercez-vous à couper les résumés sans arrêter le traitement des tickets et précisez qui annonce la suspension et qui décide de la lever.

Demandez à une autre personne de retrouver la version approuvée du modèle et qui peut arrêter le pilote en lisant seulement le dossier. Si elle doit contacter la personne qui a lancé le service, la décision n’est pas encore assez documentée.

## À retenir

- Nommez les responsables de la décision et délimitez l’usage approuvé.
- Conservez les justificatifs versionnés sans dupliquer les données privées.
- Fixez les déclencheurs de revue et exercez-vous à arrêter la fonctionnalité.
