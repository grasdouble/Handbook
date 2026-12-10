Évaluez un système RAG de support en localisant où les preuves utiles sont perdues ou mal utilisées : sélection des sources, classement du retrieval, assemblage du contexte ou génération de la réponse. Traitez chaque étape comme une question diagnostique distincte ; un score global peut masquer le composant à corriger.

## Séparer retrieval et qualité de réponse

Utilisez un ticket synthétique de connexion, en lecture seule, et des documents support datés. Pour chaque requête, notez la source approuvée et sa révision, les chunks ou documents pertinents et le contexte final transmis au modèle. Gardez l’unité jugée et les annotations cohérentes d’une comparaison à l’autre. Incluez différentes langues, anciennetés de documents et preuves manquantes ; ne laissez pas un parcours simple et réussi représenter tout le workflow.

Lisez les résultats de retrieval et de réponse côte à côte, sans les traiter comme des scores interchangeables. Utilisez le rappel pour vérifier si les preuves annotées apparaissent dans les résultats, et la précision pour examiner la liste renvoyée, avec l’unité et le seuil définis dans les leçons correspondantes. Examinez ensuite le contexte assemblé exact et évaluez la fidélité des affirmations factuelles à ce contexte. Un échec de retrieval, d’assemblage du contexte ou une réponse non étayée demande une correction différente.

## Localiser l’étape défaillante

Si une source pertinente manque dans les résultats candidats, examinez la couverture du corpus, le traitement de la requête, les filtres, les frontières des chunks et le rappel du retrieval. Si des passages utiles sont présents mais que des distracteurs dominent la shortlist, examinez le classement et la précision. Si les bonnes preuves sont récupérées mais omises ou tronquées avant d’atteindre le modèle, vérifiez l’assemblage du contexte. Si les preuves sont présentes mais que la réponse ajoute une affirmation non étayée, examinez la génération et les règles. Une réponse étayée par un guide périmé révèle un problème de sélection ou d’actualité des sources, pas seulement de fidélité.

Comparez les échecs par famille de questions, langue, révision ou ancienneté de la source et filtre d’accès. Pour chaque requête en échec, consultez une trace ou un compte rendu afin de vérifier les identifiants et passages récupérés ainsi que le contexte exact transmis au modèle ; une citation ou la réponse finale ne révèle pas un passage omis. Ne compensez pas un retrieval faible en élargissant aveuglément le contexte ou en réécrivant le prompt.

## Suivre les preuves dans une exécution

Un compte rendu diagnostique utile contient un ticket synthétique respectueux de la vie privée, la source attendue et sa révision, la liste des résultats du retrieval, le contexte assemblé, la réponse générée et l’étape jugée défaillante. Une personne peut ainsi localiser la perte sans conserver de contenu brut de support. L’instrumentation relie ces éléments mais ne constitue pas un score de qualité ; limitez l’accès et la conservation au workflow d’évaluation approuvé.

Attribuez les problèmes au responsable du composant défaillant : responsables du contenu ou du corpus pour les consignes périmées ou incomplètes, responsables du retrieval pour les échecs de classement, de filtre ou de découpage, et responsables de la réponse ou des règles pour les affirmations non étayées malgré des preuves disponibles. Pour le support, l’assistant reste en lecture seule ; une personne autorisée gère toute action conséquente sur un compte.

## À retenir

- Gardez une unité de jugement et une trace versionnée des preuves, de la source au contexte transmis au modèle.
- Utilisez les diagnostics de retrieval pour les preuves absentes ou hors sujet, et la revue de fidélité pour les affirmations non étayées.
- Attribuez chaque échec au corpus, au retrieval, à l’assemblage du contexte ou à la réponse avant de modifier la mauvaise étape.
