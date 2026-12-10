L’assistant de support compare une question sur un téléphone remplacé à des passages de guides de connexion. La recherche renvoie des candidats « proches », mais que signifie cette proximité ? Cette leçon définit les vecteurs et les métriques de distance, détaille un petit exemple avec des calculs exacts et explique quand préférer la similarité vectorielle à la recherche lexicale.

## Du texte aux vecteurs

Un modèle d’embedding transforme un texte en **vecteur**, c’est-à-dire une liste ordonnée de nombres. La requête et chaque passage candidat sont représentés dans le même espace afin que le moteur puisse les comparer. Les embeddings de texte réels ont généralement de nombreuses dimensions ; le [guide OpenAI](https://platform.openai.com/docs/guides/embeddings) les présente comme des représentations numériques utiles pour mesurer la parenté. Un vecteur n’est pas un résumé lisible, et ses coordonnées ne portent pas d’étiquettes simples comme « connexion » ou « date ».

Pour comprendre le calcul, prenons de minuscules vecteurs fictifs en deux dimensions — pas des résultats réels de modèle. Soit la requête **q = (1, 1)**. Le candidat A est **a = (2, 1)** et le candidat B est **b = (2, 2)**. Ces valeurs jouets rendent le calcul visible ; les embeddings réels sont bien plus grands et appris par un modèle.

## La métrique définit la proximité

La similarité cosinus compare les directions. Pour q et a, le produit scalaire vaut **1×2 + 1×1 = 3** ; les normes valent **√2** et **√5**, donc le cosinus vaut **3/(√2×√5) = 3/√10 ≈ 0,949**. Pour q et b, le produit scalaire vaut **4** et les normes valent **√2** et **√8**, donc le cosinus vaut **4/(√2×√8) = 1**. Le cosinus classe donc b comme plus proche par sa direction.

La distance euclidienne mesure plutôt la séparation en ligne droite. De q à a, elle vaut **√((1−2)²+(1−1)²) = 1**. De q à b, elle vaut **√((1−2)²+(1−2)²) = √2 ≈ 1,414**. La distance la plus basse étant la plus proche, l’euclidienne classe a en premier. Le classement diffère parce que le cosinus ignore la longueur du vecteur alors que l’euclidienne en tient compte. Ces scores illustrent les métriques, pas le classement d’une vraie question de support par un modèle d’embedding.

La [référence Google ML](https://developers.google.com/machine-learning/clustering/dnn-clustering/supervised-similarity) explique aussi le produit scalaire, qui dépend de la direction et de la longueur. Certains systèmes utilisent des vecteurs normalisés et le produit scalaire pour obtenir un classement proche du cosinus ; la [documentation des métriques FAISS](https://github.com/facebookresearch/faiss/wiki/MetricType-and-distances) décrit ce lien. Les moteurs de recherche exposent la métrique choisie dans leur recherche de plus proches voisins ; le [guide des vecteurs denses Elastic](https://www.elastic.co/docs/reference/elasticsearch/mapping-reference/dense-vector) décrit la recherche k-NN selon une métrique configurée. Suivez la métrique attendue par le modèle d’embedding et l’index au lieu de mélanger des hypothèses incompatibles.

## Choisir une recherche adaptée à la question

La similarité vectorielle peut aider lorsque « J’ai perdu mon authentificateur » et « J’ai changé de téléphone » doivent retrouver le même guide approuvé de récupération. La recherche lexicale convient souvent mieux à un identifiant synthétique exact, comme `SUP-2048`, à un code de politique, une citation ou une chaîne de version. Une recherche hybride peut combiner les deux. Quelle que soit la méthode, vérifiez la date du passage, les droits d’accès et son lien avec la réponse : la proximité n’est pas une preuve de vérité. Une personne confirme les changements importants au compte.

## À retenir

- Les vecteurs rendent les textes comparables ; la métrique définit la proximité.
- Le cosinus et la distance euclidienne peuvent classer les candidats différemment.
- Utilisez les vecteurs pour les paraphrases, la recherche lexicale pour les termes exacts et vérifiez les sources dans les deux cas.
