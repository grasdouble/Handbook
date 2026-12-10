Plusieurs équipes utilisent un assistant interne pour résumer des tickets de connexion, mais chacune souhaite un style ou un format durable. Le fine-tuning efficace en paramètres, ou PEFT, désigne une catégorie de méthodes d'adaptation qui modifient moins de paramètres qu'un fine-tuning complet. Apprenez comment cette catégorie se distingue de LoRA et comment déterminer si plusieurs adapters répondent à un vrai besoin de support.

## PEFT désigne une catégorie, pas une méthode unique

[PEFT](https://huggingface.co/docs/peft/index) comprend différentes méthodes, comme LoRA, le prompt tuning, le prefix tuning et IA3. Elles adaptent le modèle de manières différentes ; leurs noms ne sont pas interchangeables. [LoRA](https://arxiv.org/abs/2106.09685) est une méthode PEFT particulière : elle apprend des mises à jour de faible rang pour certains poids du modèle tandis que les poids de base restent figés. D'autres méthodes utilisent d'autres composants entraînables. Une leçon ou une configuration qui parle de « LoRA » doit désigner cette méthode, pas toute la catégorie PEFT.

PEFT peut faciliter la gestion d'un modèle de base partagé avec des adapters spécifiques à certaines tâches, mais le modèle de base doit toujours être chargé et servi. Le stockage, la mémoire d'exécution, la compatibilité, le chargement et le choix d'adapter dépendent du modèle et de la pile de serving. Un adapter léger ne rend pas automatiquement l'inférence plus rapide, ne garantit pas une frontière de sécurité isolée et ne garantit pas le changement de plusieurs adapters sans coût opérationnel. Versionnez et évaluez chaque adapter avec son modèle de base et sa configuration correspondants.

## Déterminer si un adapter est justifié

Considérez un assistant de support qui doit produire le même résumé concis pour plusieurs workflows d'équipe. Vérifiez d'abord si un prompt partagé et des documents produit datés récupérés à la requête répondent au besoin. Si un comportement stable reste insatisfait, une méthode PEFT mérite peut-être une évaluation. Gardez les consignes de connexion changeantes dans les documents récupérés, pas dans les poids de l'adapter. Utilisez des tickets synthétiques en lecture seule : l'assistant rédige un résumé et une personne confirme tout changement important de compte.

Le [quicktour PEFT](https://huggingface.co/docs/peft/quicktour) présente le workflow d'adapters de la bibliothèque, et sa [référence LoRA](https://huggingface.co/docs/peft/package_reference/lora) couvre les options de cette méthode. La [documentation Trainer de Transformers](https://huggingface.co/docs/transformers/trainer) décrit une interface d'entraînement. Si la mémoire requise par le modèle de base figé est le problème, la [quantification de Transformers](https://huggingface.co/docs/transformers/quantization/bitsandbytes) est une autre option, dont la prise en charge dépend de l'accélérateur et du backend. La quantification ne définit pas PEFT, et PEFT n'implique pas la quantification.

Point de contrôle : classez LoRA, le prompt tuning et IA3. Résultat vérifiable : chacun est une méthode de la catégorie PEFT, tandis que LoRA apprend précisément des mises à jour de poids de faible rang. Comparez ensuite le modèle adapté candidat au modèle de base sur des tickets synthétiques réservés et des documents datés. Vérifiez l'appui factuel, la structure du résumé, la langue et le respect de la décision humaine. Si le prompt et la récupération atteignent déjà l'objectif, gardez la configuration la plus simple ; sinon, consignez précisément la méthode, le modèle et la version de l'adapter pour rendre les déploiements et retours arrière compréhensibles.

## À retenir
- PEFT est la catégorie ; LoRA est une méthode spécifique de cette catégorie.
- Les adapters ne remplacent ni le modèle de base, ni la récupération des faits actuels, ni la confirmation humaine.
- Évaluez chaque méthode et chaque version sur la même tâche de support avant déploiement.
