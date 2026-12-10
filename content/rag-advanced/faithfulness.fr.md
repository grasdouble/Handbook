Une réponse peut citer le bon document support tout en ajoutant une affirmation qu’il ne contient pas. Cette leçon vous aide à vérifier la fidélité des affirmations d’un assistant support de connexion, sans la confondre avec le rappel de retrieval, l’exhaustivité de la réponse ou l’actualité des sources.

## Comparer les affirmations au contexte récupéré

La fidélité demande si les affirmations factuelles générées sont soutenues par le contexte effectivement récupéré par le système. Décomposez la réponse en affirmations vérifiables au lieu de noter tout le paragraphe comme « bon ». Supposons qu’un ticket synthétique, en lecture seule, indique qu’une connexion bloque après le SSO et que l’assistant récupère un guide support daté. Si le guide soutient « le guide couvre la connexion fédérée » mais ne dit rien d’un verrouillage de compte, la première affirmation peut être étayée et la seconde ne l’est pas. Un identifiant de source à côté des deux phrases ne les rend pas toutes deux fidèles.

Un score simple par affirmation est le nombre d’affirmations factuelles étayées divisé par le nombre total d’affirmations factuelles évaluées. Par exemple, deux affirmations étayées sur trois donnent 2/3. Si une réponse ne contient aucune affirmation factuelle, le ratio est indéfini ; signalez ce cas séparément. Précisez comment votre évaluateur traite les affirmations composées, les opinions et les énoncés impossibles à vérifier ; un changement de méthode de découpage change le dénominateur. L’article [FactScore](https://arxiv.org/abs/2305.14251) illustre l’évaluation de faits atomiques, et la [métrique de fidélité Ragas](https://docs.ragas.io/en/latest/concepts/metrics/available_metrics/faithfulness/) permet d’évaluer automatiquement le support dans le contexte récupéré. Considérez les scores de modèles comme des signaux à vérifier, pas comme des preuves infaillibles.

## Distinguer les questions voisines

La fidélité n’est pas le rappel. Le rappel compare les éléments pertinents récupérés à l’ensemble des éléments pertinents d’un corpus annoté ; la fidélité compare les affirmations de la réponse au contexte fourni au modèle. Si la procédure correcte n’a jamais été récupérée, la réponse peut être fidèle à un contexte incomplet tout en échouant à répondre à la question. À l’inverse, le retrieval peut inclure la bonne procédure et la réponse inventer une exception absente. Utilisez des annotations de retrieval pour le premier échec et une revue des affirmations pour le second.

La fidélité ne prouve pas non plus qu’une source soit actuelle, fiable ou correcte. Le modèle peut répéter fidèlement un guide produit périmé. Notez la date et la version du document, choisissez la source approuvée qui s’applique et évaluez l’actualité séparément. [TruLens](https://www.trulens.org/) peut relier des contrôles de groundedness aux traces de retrieval ; examinez le passage d’origine lorsqu’un contrôle signale une affirmation. Si le passage manque ou reste ambigu, l’assistant doit dire qu’il ne peut pas confirmer la réponse plutôt que de combler le manque par une supposition.

## Appliquer un protocole de revue sûr

Pour une petite évaluation, donnez aux personnes qui évaluent un ticket synthétique, les passages exacts récupérés et la réponse générée. Demandez-leur de marquer chaque affirmation factuelle comme étayée, contredite ou non établie par ces passages, et de noter la source et sa date. Comparez les alertes automatiques aux jugements humains pour les conseils support à conséquences importantes. L’assistant peut rechercher et résumer les documents dans un environnement en lecture seule ; il ne doit pas modifier les paramètres de connexion ni les comptes. Une personne autorisée confirme toute étape importante à l’aide de la procédure approuvée.

N’adoptez pas un seuil universel d’affirmations non étayées tiré d’un exemple. Définissez une règle de release à partir de vos propres cas représentatifs et de votre tolérance au risque, et indiquez numérateur, dénominateur, règles de découpage et périmètre des sources. Le score reste ainsi interprétable et un changement de comportement de l’évaluateur ne se fait pas passer pour une amélioration produit.

## À retenir

- Vérifiez chaque affirmation factuelle dans le passage récupéré ; une citation seule n’est pas une preuve.
- Fidélité, rappel du retrieval, exhaustivité et actualité des sources répondent à des questions différentes.
- Si les preuves manquent ou sont périmées, dites-le et laissez les décisions importantes à une personne autorisée.
