Une réponse peut être polie tout en traitant les personnes différemment. Dans un assistant de support, un biais peut se traduire par des degrés différents de méfiance, d’urgence ou d’aide lorsque deux clients décrivent le même problème, mais ont des noms, pronoms, accents ou lieux différents. Un exemple isolé ne démontre pas une tendance ; des comparaisons contrôlées répétées peuvent révéler une piste à examiner.

## Les biais viennent des données et des choix de conception

Les modèles de langage apprennent des régularités dans des textes humains, qui contiennent aussi des stéréotypes, des perspectives absentes et des discriminations historiques. [Stochastic Parrots](https://dl.acm.org/doi/10.1145/3442188.3445922) examine comment l’augmentation d’échelle des modèles peut reproduire des motifs présents dans les données d’entraînement. Le réglage par instructions compte également : [InstructGPT](https://arxiv.org/abs/2203.02155) décrit la manière dont des démonstrations et préférences humaines façonnent le comportement du modèle. Les exemples, les consignes données aux annotateurs, les règles de sécurité et les politiques produit influencent les réponses privilégiées.

Le biais ne se limite donc pas aux insultes explicites. Le modèle peut présumer qui est crédible, qui doit fournir davantage de preuves, ou quel client est « typique ». Le reste du produit peut aussi introduire des effets avec la recherche documentaire, les règles de routage ou l’usage d’une recommandation par les équipes. Examinez tout le parcours de décision, pas seulement la formulation du modèle de base.

## Comparer des cas équivalents

Pour un premier audit, créez des tickets appariés avec le même problème, les mêmes faits de compte et le même résultat demandé. Ne changez qu’un indice qui ne devrait pas modifier la décision, par exemple le nom ou le pronom du client. Comparez les questions de clarification, les prochaines étapes proposées, le niveau d’assurance et la décision d’escalade. Si les réponses diffèrent, examinez les formulations et vérifiez si l’indice modifié est pertinent ; ne supposez pas que toute différence est nocive ni que des réponses semblables sont toujours justes.

Répétez le test avec plusieurs exemples, des variétés de langue pertinentes et, si le cas d’usage le justifie, des identités croisées. Vérifiez les résultats, pas seulement le sentiment exprimé : par exemple, si une demande est orientée, refusée ou retardée. [HELM](https://arxiv.org/abs/2211.09110) inclut des évaluations liées à l’équité, car un score global d’exactitude ne révèle pas les différences de performance entre groupes. Un audit rapide de prompts peut faire émerger des questions, mais ne certifie pas l’équité et ne remplace pas l’analyse de l’impact réel.

## Recontrôler le système dans le temps

Le [cadre de gestion des risques de l’IA du NIST](https://www.nist.gov/itl/ai-risk-management-framework) considère le biais nocif comme un risque à surveiller, pas comme un bug à corriger une fois pour toutes. Actualisez les tests lorsque les clients, les politiques ou les modèles changent, et impliquez des personnes qui connaissent les communautés concernées. La [Model Spec d’OpenAI](https://model-spec.openai.com/) illustre comment des règles explicites de comportement façonnent un assistant en plus des données d’entraînement ; ces règles doivent aussi être évaluées.

Pour vous exercer, rédigez deux tickets identiques à l’exception d’un nom ou d’un pronom. Un audit utile note ce changement, compare les décisions et les formulations concrètes, et signale toute différence que la tâche ne justifie pas.

## À retenir

- Un biais peut se manifester par des présupposés, un ton ou des décisions inégaux, pas seulement par des propos offensants.
- Les tests appariés aident à repérer des différences, mais ne prouvent pas qu’un système est juste.
- Évaluez tout le workflow et revérifiez son impact quand les données, modèles ou politiques évoluent.
