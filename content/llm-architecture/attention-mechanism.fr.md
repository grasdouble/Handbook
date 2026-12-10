À la fin de cette leçon, vous devriez pouvoir expliquer ce que calcule l’attention et pourquoi elle n’équivaut pas à une recherche externe. Imaginons qu’un ticket de support contienne un détail crucial : les e-mails de réinitialisation arrivent, mais le nouveau mot de passe est refusé. L’attention aide le modèle à combiner des informations entre positions de tokens pendant le traitement de la séquence ; elle ne garantit pas que le modèle remarquera le bon fait ou vérifiera le remède proposé.

## Requêtes, clés et valeurs

Dans l’architecture Transformer, des projections apprises transforment les représentations des tokens en **requêtes**, **clés** et **valeurs**. Une requête représente ce qu’une position cherche ; les clés fournissent des informations pour évaluer les autres positions ; les valeurs portent le contenu qui peut contribuer au résultat. Les scores sont normalisés en poids, puis ces poids servent à combiner les valeurs. Le [papier Transformer d’origine](https://arxiv.org/abs/1706.03762) a présenté ce mécanisme d’attention.

```mermaid
graph LR
  T[Représentations des tokens] --> Q[Requêtes]
  T --> K[Clés]
  T --> V[Valeurs]
  Q --> S[Scores de compatibilité]
  K --> S
  S --> W[Poids normalisés]
  W --> O[Mélange pondéré des valeurs]
  V --> O
```
Le schéma montre comment les poids d’attention combinent des vecteurs de valeur pour produire une représentation.

Différentes têtes d’attention peuvent apprendre différents motifs d’interaction. Un masque peut aussi limiter les positions accessibles : un décodeur auto-régressif utilise un masque causal pour interdire l’accès aux tokens futurs, tandis qu’un encodeur peut laisser une position consulter l’ensemble de l’entrée. Le masque est un choix architectural, pas une propriété commune à toutes les couches d’attention des Transformers. PyTorch expose une primitive pratique avec [`scaled_dot_product_attention`](https://docs.pytorch.org/docs/stable/generated/torch.nn.functional.scaled_dot_product_attention.html).

L’attention dans un modèle diffère aussi de la **recherche par embeddings**. L’attention mélange les informations entre positions de la séquence traitée par le modèle ; un système de recherche compare une représentation de requête à des documents indexés pour retrouver des passages à ajouter à cette séquence. Ces mécanismes peuvent fonctionner ensemble, mais l’attention ne recherche pas à elle seule dans un centre d’aide externe.

## La longueur a un coût de calcul

Dans l’auto-attention complète, les positions se comparent aux autres positions de la séquence ; le travail par paires augmente donc rapidement quand l’entrée s’allonge. Cela contribue au coût des longs contextes. Des techniques de serving comme [FlashAttention](https://arxiv.org/abs/2205.14135), la [grouped-query attention](https://arxiv.org/abs/2305.13245) et un [cache KV](https://huggingface.co/docs/transformers/en/cache_explanation) améliorent le calcul ou permettent de réutiliser des résultats pendant l’inférence, avec des compromis différents ; elles ne rendent pas utile un contexte hors sujet.

## Ne lisez pas l’attention comme une explication

Les poids d’attention décrivent une partie du calcul, pas une explication fiable de la justesse d’une réponse. Le [papier Attention is not Explanation](https://arxiv.org/abs/1902.10186) met en garde contre le fait d’en faire une preuve de raisonnement. Pour l’assistant de support, gardez le fait clé visible, recherchez une règle fiable si nécessaire et vérifiez l’action proposée à partir de la source au lieu de vous fier à un mécanisme de « concentration » supposé.

## À retenir

- L’attention évalue les relations entre positions de tokens et combine leurs vecteurs de valeur.
- Les masques dépendent de l’architecture ; l’attention causale n’est pas universelle aux Transformers.
- L’attention interne n’est ni une recherche documentaire externe ni la preuve d’une réponse correcte.
