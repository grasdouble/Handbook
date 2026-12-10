Un LLM reçoit plus que le texte visible que vous venez de taper. Il peut aussi recevoir des consignes, des échanges précédents ou des extraits de documents, puis doit encore produire sa réponse. L’ensemble doit tenir dans sa **fenêtre de contexte** : la quantité maximale de tokens que le modèle peut traiter pour une requête donnée, sortie comprise.

## Un espace partagé entre entrée et réponse

Reprenons le ticket. Pour produire son résumé, l’assistant peut utiliser le message original, une consigne comme « Résume en deux phrases », des messages antérieurs et le format de sortie demandé. Tout cela consomme une partie de la fenêtre. La réponse générée en consomme aussi : si l’on remplit presque tout l’espace avec le texte d’entrée, il reste moins de place pour produire une réponse longue.

Imaginez un bureau de travail. Vous y posez le ticket, les instructions et les notes utiles ; la réponse doit également être écrite sur ce bureau. Un bureau plus grand permet d’y placer plus de documents, mais ne garantit pas que la bonne note sera consultée. De même, une fenêtre plus grande augmente la quantité de texte qu’un modèle peut recevoir, sans garantir que chaque détail d’un long échange influencera correctement la réponse.

## Choisir ce qui mérite de rester dans le contexte

Supposons que le ticket soit devenu un fil de cinquante messages : il contient des salutations répétées, des échanges sur les disponibilités de l’équipe, plusieurs tentatives de dépannage et la phrase qui précise que les e-mails de réinitialisation arrivent. Tout coller peut être possible, mais le résultat peut être plus coûteux et plus difficile à contrôler.

Pour un résumé destiné à la prochaine personne du support, sélectionnez les faits qui changent l’action : le client ne peut pas se connecter, deux réinitialisations ont échoué, les e-mails arrivent, le nouveau mot de passe est refusé. Ajoutez la consigne et le format attendu. Écartez les salutations et les détails qui n’aident pas à comprendre le problème. Ne supprimez toutefois pas un fait simplement parce qu’il semble étrange : s’il peut changer la réponse, gardez-le ou vérifiez-le.

Cette préparation ne signifie pas qu’un long message échouera toujours, ni qu’un extrait court sera toujours suffisant. Elle vous donne plutôt un moyen de rendre les éléments déterminants visibles et de réserver de la place à la réponse. Si l’information nécessaire ne tient pas, résumez les parties secondaires, traitez le fil par étapes ou recherchez le passage pertinent avant de demander une synthèse.

## Essayez avec le ticket

Imaginez que vous ne pouvez fournir qu’un extrait. Choisissez les quatre faits utiles ci-dessus, puis écrivez une consigne qui demande un résumé sans inventer le statut de la commande. Comparez cette version à un prompt contenant toute la conversation : votre sélection a-t-elle conservé les faits nécessaires à la personne qui reprendra le dossier ?

## À retenir

- La fenêtre de contexte contient les consignes, les documents et l’historique pertinents, ainsi que la réponse générée.
- Une grande fenêtre permet d’inclure davantage de texte, mais ne garantit pas un usage fidèle de chaque détail.
- Gardez visibles la tâche et les faits qui changent la réponse ; réduisez le reste avec discernement.