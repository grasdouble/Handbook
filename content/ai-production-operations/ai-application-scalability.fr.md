Un assistant de support répond vite à une personne, puis ralentit à la prise de poste quand plusieurs personnes demandent un résumé en même temps. Pour augmenter la capacité, commencez par trouver ce qui sature. Vous allez distinguer le temps d’attente du temps de traitement pour choisir une action adaptée au goulot d’étranglement.

## Mesurer l’attente et le traitement séparément

Notez quand la demande arrive, quand son traitement commence et quand le résumé est prêt. Distinguez si possible le temps de recherche du temps passé dans le modèle. Suivez la taille de la file et le 95e centile du temps de réponse, appelé P95 : environ 95 % des demandes se terminent au plus à ce délai. Une moyenne stable peut masquer une attente croissante sur les demandes lentes. Comparez le même mélange de tickets synthétiques courts et longs avant et après une modification.

Si le travail commence vite mais que les sorties longues prennent plus de temps, examinez d’abord la quantité de texte générée. Pour une relève d’équipe, un résumé plus court peut suffire. Si le traitement reste stable mais que la file grossit alors que les workers sont occupés, le service ne tient pas le rythme des arrivées. Ajouter de la capacité aide si les workers saturent, mais pas si la limite vient d’un quota partagé ou d’un service de recherche en amont.

## Adapter la réponse au goulot

Séparez les résumés interactifs des tâches de fond qui peuvent attendre. Traitez ces dernières par lots si leur délai le permet : un lot peut améliorer le débit et retarder un résultat individuel. Ne mettez en cache que ce que les règles d’accès et la fraîcheur des données permettent. Réutiliser une version de document ou un préfixe de prompt n’équivaut pas à réutiliser un résumé de ticket privé. Le [guide d’optimisation de la latence](https://developers.openai.com/api/docs/guides/latency-optimization) propose d’autres façons de réduire le travail par requête.

Si les workers sont le facteur limitant, un répartiteur distribue les demandes entre plusieurs instances. Les réplicas acceptent davantage de demandes simultanées ; le parallélisme de modèle répartit un modèle sur plusieurs appareils, par exemple si ses poids ne tiennent pas sur un seul accélérateur. En auto-hébergement, un moteur comme [vLLM](https://docs.vllm.ai/) peut regrouper des demandes en cours de traitement. Mesurez l’effet sur le P95 au lieu de le supposer.

## Prévoir la saturation

Limitez la file interactive, fixez des délais et arrêtez le travail annulé si vos dépendances le permettent. Un message clair de surcharge vaut mieux qu’une attente indéfinie. Imaginez un traitement qui reste à deux secondes avec un P95 qui atteint dix secondes à l’arrivée du trafic. Mesurez l’attente en file avant de changer de modèle : le temps manquant précède peut-être le traitement.

## À retenir

- Mesurez où part le temps sous une charge simultanée représentative.
- Réduisez, différez ou répartissez le travail selon le goulot réel.
- Bornez la file et définissez ce que les utilisateurs voient à saturation.
