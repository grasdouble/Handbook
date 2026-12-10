Nous avons suivi un ticket à travers plusieurs méthodes d’IA. Voyons maintenant celle qui peut rédiger son résumé : le **grand modèle de langage**, ou **LLM** (*large language model*). L’objectif de cette leçon est simple : comprendre ce que le LLM fait quand il génère du texte, et ce que cette tâche ne lui garantit pas.

## Un modèle entraîné sur le langage

Un LLM est un modèle informatique entraîné sur de grands ensembles de texte. Pendant l’entraînement, il apprend des régularités dans la façon dont les morceaux de texte se suivent. Lorsqu’on lui fournit une consigne et un ticket, il utilise le contexte présent pour générer une suite de texte, morceau après morceau.

Ces morceaux sont appelés **tokens**. Un token peut être un mot, une partie de mot, un signe de ponctuation ou un autre fragment. Nous les examinerons de plus près dans la prochaine leçon ; pour l’instant, retenez que le modèle ne reçoit pas une idée abstraite du ticket : il traite une séquence de tokens.

Prenons notre ticket : après deux demandes de réinitialisation, les e-mails arrivent, mais le nouveau mot de passe est refusé ; une commande est en attente. Une consigne pourrait être : « Résume ce ticket en deux phrases. N’ajoute aucun fait qui n’y figure pas. » Le modèle reçoit le texte de la consigne et du ticket comme contexte, puis génère le résumé à partir de ce contexte.

## Prédire la suite n’est pas vérifier les faits

Pour générer le texte, le modèle estime quel token pourrait suivre ceux qu’il a déjà reçus ou produits. Il sélectionne un token, l’ajoute à la séquence, puis recommence. Cette prédiction répétée peut produire une phrase grammaticalement naturelle et adaptée à la consigne. Elle n’est pas une recherche automatique dans le compte du client, ni une comparaison garantie avec une base de données officielle.

Cette différence compte dans un résumé. Le modèle peut écrire « la commande est en retard » parce que cette suite semble plausible dans une conversation de support, alors que le ticket dit seulement qu’elle est en attente. La phrase peut être fluide tout en allant au-delà de la source. À l’inverse, donner au modèle le texte du ticket lui fournit une base utile pour résumer, mais ne garantit pas qu’il reprendra chaque détail correctement.

## Comment lire la sortie d’un LLM

Pensez au LLM comme à un générateur de langage conditionné par son contexte, pas comme à un témoin qui sait ce qui s’est réellement passé. Une bonne consigne peut guider la longueur, le ton et le format du résumé. Elle ne transforme pas le modèle en vérificateur de faits. Pour une tâche créative ou une première reformulation, cette capacité peut être très utile. Si le résumé oriente une décision de support, il faut confronter ses affirmations au ticket original.

Essayez mentalement cette vérification : « La cliente a demandé deux réinitialisations » est directement soutenu par le ticket. « La commande a été expédiée » ne l’est pas. La distinction entre ces deux phrases restera utile quand nous étudierons les tokens, la fenêtre de contexte et les limites des LLM.

## À retenir

- Un LLM est entraîné à générer du texte à partir du contexte reçu.
- Il produit une suite en prédisant des tokens, l’un après l’autre.
- Une formulation plausible n’est pas une vérification : comparez les faits importants à la source.