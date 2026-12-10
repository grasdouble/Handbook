
Imaginez que votre équipe de support reçoive ce message : « Le tableau de bord est clair, mais l'export de mes factures affiche une erreur. » Vous écrivez « Classe ce ticket » et recevez un paragraphe, une catégorie inconnue, ou les deux. Le modèle ne faisait pas exprès de compliquer la tâche : votre demande lui laissait des choix importants à deviner.

Un **prompt** est l'entrée que vous donnez à un modèle de langage, c'est-à-dire au système d'IA qui génère une réponse. Il peut contenir des instructions, des informations à traiter et, quand c'est utile, des exemples du résultat attendu. Voyez-le comme un brief : plus il est clair, moins le modèle doit deviner. Le [guide de prompting d'OpenAI](https://platform.openai.com/docs/guides/prompt-engineering) recommande de préciser la tâche et la réponse souhaitée.

## D'une demande floue à un prompt exploitable

« Classe ce ticket » nomme une tâche, mais pas les catégories possibles ni la forme de la réponse. Cette version est plus utile, car elle ajoute ces instructions :

```text
Classe ce ticket de support comme Bug, Facturation, Question ou Satisfaction.
Bug = une fonction du produit ne marche pas ; Facturation = un problème de
paiement ; Question = une demande d'information sans problème signalé ;
Satisfaction = un avis positif sans demande ni problème.
Réponds avec un seul label.

Ticket : « Le tableau de bord est clair, mais l'export de mes factures affiche une erreur. »
```

Le ticket est l'**entrée** à classer. Ce n'est pas un exemple résolu : aucune réponse attendue ne lui est associée à l'avance. Le prompt demande un label et limite la forme de la réponse. Dans les prochaines leçons, nous ajouterons des paires d'entrées et de réponses comme exemples, seulement si une instruction seule laisse trop de place à l'interprétation.

## Les éléments d'un brief

Un bon prompt précise souvent la **tâche** (ce qu'il faut faire), le **contexte** (les faits ou le public qui comptent), les **contraintes** (les limites comme la longueur ou les règles) et la **sortie** (la forme de la réponse). Inutile de créer quatre rubriques à chaque fois. Donnez les détails qui changeraient une réponse correcte. Si les labels ont un sens précis, définissez-les ; si un collègue doit coller le résultat dans un outil, indiquez le format exact.

Les instructions guident le modèle sans garantir une réponse correcte. Un prompt ne peut pas fournir une règle interne, l'historique du ticket ou un texte source que vous n'avez pas donné ; une tâche ambiguë peut aussi admettre plusieurs interprétations raisonnables. La [vue d'ensemble d'Anthropic](https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview) rappelle que reformuler le prompt n'est pas toujours la meilleure solution : le modèle ou l'outil peut ne pas convenir.

Essayez le prompt ci-dessus avec le ticket cité. La réponse vérifiable est exactement `Bug`, car le ticket signale qu'une fonction du produit ne marche pas. Si le modèle renvoie une phrase ou un autre label, vérifiez d'abord si les choix autorisés et la règle étaient assez explicites ; ajouter des adjectifs ne suffira pas forcément.

## À retenir

- Un prompt est un brief qui peut contenir des instructions, une entrée à traiter et des exemples facultatifs.
- Nommez la tâche et la forme de réponse au lieu de laisser le modèle les déduire.
- Les instructions orientent la réponse ; elles ne fournissent pas les faits manquants et ne garantissent pas la justesse.
