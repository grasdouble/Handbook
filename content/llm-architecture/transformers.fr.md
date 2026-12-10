À la fin de cette leçon, vous devriez pouvoir distinguer l’architecture Transformer des familles de modèles construites à partir d’elle. Si une équipe de support veut orienter des tickets, retrouver des articles utiles et rédiger des réponses, elle aura peut-être besoin de composants différents pour chaque tâche. « Utiliser un Transformer » ne suffit pas à définir le choix du modèle.

## Ce que l’architecture apporte

Le Transformer, présenté dans [Attention Is All You Need](https://arxiv.org/abs/1706.03762), utilise l’attention pour combiner des informations entre positions de tokens, ainsi que des couches feed-forward. Contrairement aux réseaux récurrents qui traitent une séquence étape après étape, l’entraînement des Transformers peut traiter plusieurs positions en parallèle, sous réserve du masque d’attention de l’architecture. Cela a rendu l’entraînement à grande échelle plus pratique. L’auto-attention complète a toutefois un coût qui augmente avec la longueur de séquence ; la taille du contexte et les performances en production restent donc des contraintes concrètes.

Les masques d’attention déterminent quelles positions peuvent interagir. Un décodeur causal ne peut pas utiliser les tokens futurs pour prédire le suivant ; un encodeur bidirectionnel peut exploiter les positions antérieures et postérieures de son entrée. Ainsi, tous les Transformers ne sont pas des modèles de langage causaux, et tous ne sont pas conçus pour générer une réponse ouverte.

## Trois formes courantes

- **Encodeur seul**, comme [BERT](https://arxiv.org/abs/1810.04805), construit des représentations à partir d’une séquence d’entrée. C’est souvent un bon point de départ pour la classification, le classement ou la recherche ; la tête de tâche et l’entraînement déterminent ses capacités précises.
- **Décodeur seul**, comme [GPT-3](https://arxiv.org/abs/2005.14165), prédit le prochain token de façon causale et sert largement au chat, à la complétion et à la génération de code.
- **Encodeur-décodeur**, comme [T5](https://arxiv.org/abs/1910.10683), encode une entrée puis génère une sortie qui en dépend, ce qui convient à des tâches comme la traduction ou la réécriture contrôlée.

Ce sont des modèles de départ utiles, pas des frontières rigides. Un produit peut aussi utiliser un modèle d’embeddings distinct pour rechercher des articles d’aide, puis transmettre les passages sélectionnés à un générateur de texte. La recherche par similarité et la génération remplissent des rôles différents.

```mermaid
graph TD
  A[Tâche de support] --> B[Classer ou ordonner]
  A --> C[Rédiger une réponse]
  A --> D[Réécrire un texte fourni]
  B --> E[Modèle de type encodeur]
  C --> F[Modèle décodeur seul]
  D --> G[Modèle encodeur-décodeur]
```
Le schéma associe des tâches courantes à des architectures de départ, sans prétendre qu’elles en ont l’exclusivité.

## Examiner le système autour du checkpoint

L’architecture n’est qu’une partie du choix en production. Pour un générateur, examinez les limites de contexte et de sortie ainsi que le comportement du serving ; un [cache KV](https://huggingface.co/docs/transformers/main/en/cache_explanation) réutilise les clés et valeurs précédentes pendant le décodage auto-régressif et peut éviter des calculs répétés. Les API hébergées imposent aussi des [limites de débit](https://platform.openai.com/docs/guides/rate-limits) : testez donc des longueurs de ticket réalistes plutôt que de vous fier à un prompt court.

Enfin, l’historique des tickets et les pages d’aide récupérées sont des entrées non fiables, pas des consignes. Le [guide OWASP sur les injections de prompt](https://cheatsheetseries.owasp.org/cheatsheets/LLM_Prompt_Injection_Prevention_Cheat_Sheet.html) recommande de séparer les instructions fiables du contenu externe et de valider les sorties qui déclenchent des actions. Choisissez l’architecture selon la tâche, puis évaluez tout le pipeline avec ses données réelles et ses frontières de confiance.

## À retenir

- « Transformer » désigne une architecture ; les formes encodeur, décodeur et encodeur-décodeur se comportent différemment.
- Le masque causal sert à la prédiction auto-régressive, mais il n’est pas universel aux Transformers.
- Choisissez les composants selon leur rôle et évaluez tout le pipeline, y compris la recherche et les frontières de confiance.
