L’équipe hésite entre une API hébergée et une exécution locale pour son assistant de support. Plutôt que de refaire la [comparaison des licences et des modes d’hébergement](/llm-evaluation-limits/open-source-vs-proprietary-models/), vous allez concevoir un essai qui permette de décider où exécuter un parcours déjà défini.

## Fixer les critères avant l’essai

Décrivez le parcours : à partir d’un ticket synthétique et des mêmes extraits datés, l’assistant prépare un brouillon qu’une personne relit. Définissez ce qui rend ce brouillon utilisable : il doit citer la bonne source et ne pas inventer une cause de panne. Fixez aussi un délai acceptable lors d’un pic d’activité et les contraintes éliminatoires, par exemple l’obligation de fonctionner sans accès à Internet. Une option qui ne respecte pas une contrainte éliminatoire sort de l’essai, même si elle est rapide.

## Rejouer le même trafic sur les deux options

Utilisez le même lot de tickets courts et longs, le même plafond de sortie et les mêmes profils de concurrence. Si vous pouvez employer le même modèle et la même version, vous isolez mieux l’effet de l’hébergement. Sinon, indiquez que l’essai compare deux configurations complètes : un écart de qualité ou de temps ne peut pas être attribué à l’hébergement seul. Dans les deux cas, évaluez les brouillons selon les mêmes critères.

Mesurez le temps de bout en bout, de la demande au brouillon prêt, ainsi que le taux d’échecs. Séparez les essais à froid, quand le modèle local doit être chargé, des essais à chaud. Pour le pic d’activité, regardez aussi les demandes les plus lentes et celles qui dépassent le délai : une moyenne flatteuse ne suffit pas à l’équipe de relève. Les documentations [Ollama](https://docs.ollama.com/) et [vLLM](https://docs.vllm.ai/) aident à configurer un environnement local représentatif.

## Vérifier ce qui ferait inverser le choix

Si le mode hors ligne est indispensable, coupez le réseau externe dans l’environnement d’essai et vérifiez que tout le parcours fonctionne encore, pas seulement le modèle. Une recherche documentaire distante peut suffire à faire échouer le test. Vérifiez aussi le comportement attendu quand le modèle est indisponible : le ticket reste lisible, aucun brouillon ne s’affiche et l’équipe peut continuer sans l’assistant.

Dans la décision, séparez résultats et hypothèses : par exemple, un coût calculé pour un pic simulé ne prédit pas à lui seul le coût mensuel. Notez le volume testé, la configuration et le changement qui justifierait de refaire l’essai.

## À retenir

- Définissez les contraintes éliminatoires et les seuils avant de mesurer.
- Comparez le même parcours sous la même charge et distinguez hébergement et choix du modèle.
- Vérifiez les modes hors ligne et dégradé lorsque la décision en dépend.
