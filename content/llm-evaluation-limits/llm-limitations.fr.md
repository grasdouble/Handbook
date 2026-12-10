Un résumé de ticket peut paraître impeccable et pourtant induire l’équipe en erreur. C’est le point central à retenir sur les limites d’un LLM : il peut produire un texte fluide à partir du contexte reçu, mais sa fluidité ne prouve ni que tout est exact ni que rien d’important n’a été oublié.

## Distinguer une source d’une supposition

Reprenons le ticket : la personne ne peut plus se connecter, a demandé deux réinitialisations, reçoit les e-mails, mais voit le nouveau mot de passe refusé. Elle mentionne aussi une commande en attente. Un résumé comme « La commande est retardée parce que le compte est bloqué » contient deux affirmations qui ne figurent pas dans le ticket : le retard et le lien causal avec le compte.

Cette erreur est facile à manquer parce que la phrase semble cohérente. Un LLM génère du texte à partir de régularités apprises et du contexte disponible ; il n’accède pas automatiquement au compte ni à l’historique de commande pour confirmer ce qu’il dit. Même lorsque la source est fournie, le modèle peut mal interpréter, omettre ou reformuler un détail de façon à en changer le sens.

## Rendre le résumé contrôlable

Une consigne utile demande au modèle de ne pas ajouter de faits et de signaler ce que la source ne précise pas. Par exemple : « Résume le problème en deux phrases. Sépare les faits du ticket des inconnues. Si le statut de la commande n’est pas donné, indique qu’il est inconnu. » Cette consigne peut réduire les suppositions, mais ne constitue pas une garantie : il faut vérifier le résultat.

Comparez chaque affirmation importante au ticket original. « Deux réinitialisations ont été demandées » est explicitement présent. « La commande est en retard » ne l’est pas. « Le mot de passe est refusé » décrit le problème signalé ; cela ne prouve pas quelle en est la cause. Si une information manque, écrivez qu’elle n’est pas connue au lieu de demander au modèle de la deviner.

## Adapter la vérification à l’usage

Pour un brouillon interne sans conséquence, une vérification rapide peut suffire. Si le résumé déclenche une action sur le compte, est envoyé directement au client ou influence une décision importante, une personne devrait le comparer à la source et consulter les systèmes faisant autorité. Plus le coût d’une erreur est élevé, moins il est raisonnable de s’appuyer uniquement sur la sortie d’un LLM.

Une bonne évaluation ne repose pas sur une démonstration réussie. Testez le type réel de tickets que l’équipe reçoit, y compris les messages ambigus, les détails contradictoires et les informations manquantes. Vérifiez séparément que le résumé conserve les faits utiles, n’en invente pas et signale les inconnues. La répétition du même prompt ne remplace pas cette vérification : une réponse convaincante peut changer avec une formulation voisine.

## À retenir

- Un texte fluide n’est pas une preuve d’exactitude ; les LLM peuvent omettre ou ajouter des détails.
- Comparez les affirmations importantes au ticket et distinguez les faits des inconnues.
- Pour toute action importante, vérifiez la source et faites intervenir une personne ou un système fiable.