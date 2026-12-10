Le LLM que nous venons d’étudier ne traite pas directement le ticket comme une page que l’on parcourt des yeux. Avant de le traiter, un **tokenizer** le découpe en unités appelées **tokens**. Comprendre cette découpe permet de mieux estimer la taille d’une demande, son coût éventuel et la place qu’elle occupera dans le contexte du modèle.

## Un token n’est pas forcément un mot

Un token peut correspondre à un mot courant, à une partie de mot, à un signe de ponctuation ou à un fragment contenant un espace. Le découpage dépend du tokenizer utilisé par le modèle. Ainsi, on ne peut pas supposer qu’un mot équivaut toujours à un token, ni qu’un texte de cent mots en français donnera le même nombre de tokens que sa traduction anglaise.

Reprenons le ticket : « J’ai demandé deux réinitialisations ; les e-mails arrivent, mais le nouveau mot de passe est refusé. » Un lecteur humain voit une phrase. Le tokenizer transforme ses caractères en une séquence d’unités adaptée au modèle. Certains mots fréquents peuvent rester groupés ; des mots rares, des noms, des accents, du code ou des emoji peuvent être découpés autrement. Le nombre exact dépend de l’outil et du modèle.

## Pourquoi le compte peut être utile

Les services peuvent facturer séparément ou différemment les tokens reçus et ceux qui sont générés. Un prompt réutilisé avec des milliers de tickets peut donc coûter davantage qu’un essai isolé. Le nombre de tokens aide aussi à savoir si une demande peut tenir dans la **fenêtre de contexte**, c’est-à-dire la capacité du modèle à traiter un échange donné. Cette capacité sera le sujet de la prochaine leçon.

Le comptage sert surtout quand il change une décision : estimer le coût d’un traitement répété, raccourcir un prompt trop long ou éviter de dépasser une limite. Pour un échange ponctuel et court, compter chaque token apporte souvent peu. Un calcul approximatif fondé sur le nombre de mots peut donner une intuition, mais pas un décompte fiable.

Il faut également utiliser le tokenizer correspondant au modèle concerné. Le résultat d’un outil ne se transporte pas automatiquement vers une autre famille de modèles : deux modèles peuvent découper la même phrase de façons différentes. Si le fournisseur propose un compteur ou un tokenizer, c’est le repère à utiliser pour estimer sa propre demande.

## Un petit exercice pratique

Prenez le ticket de l’exemple et estimez son nombre de tokens à l’œil. Ensuite, si vous avez accès au tokenizer du modèle que vous utilisez, comparez votre estimation au résultat. Ne cherchez pas à apprendre ce nombre par cœur. Observez plutôt quels fragments forment plusieurs tokens et vérifiez que le français et l’anglais ne se découpent pas nécessairement de la même façon.

## À retenir

- Un token est une unité de texte définie par le tokenizer ; ce n’est pas toujours un mot entier.
- La langue et le modèle peuvent changer le découpage et le nombre de tokens.
- Comptez avec l’outil du modèle quand le coût ou une limite de taille peut influencer votre décision.