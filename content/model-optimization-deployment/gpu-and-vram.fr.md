Estimer la mémoire à partir de la taille téléchargée du modèle est trompeur : un modèle qui résume des tickets de support a aussi besoin de place pour son runtime et les requêtes actives. Apprenez à faire une estimation avec des unités cohérentes, puis à repérer ce qu'elle omet avant de choisir un GPU.

## Convertir le nombre de paramètres en octets

Pour obtenir une borne basse approximative, multipliez le nombre de paramètres par les octets nécessaires à leur stockage. Un modèle de 7 milliards de paramètres en FP16 ou BF16 demande environ 14 milliards d'octets : 14 Go en unités décimales, soit environ 13,0 Gio. Le même nombre de paramètres en FP32 représente environ 28 Go, soit 26,1 Gio. Les outils GPU peuvent afficher des Gio alors que la fiche produit annonce des Go : comparez donc les mêmes unités. FP16 et BF16 utilisent tous deux deux octets par valeur ; leurs formats numériques diffèrent, mais pas leur taille nominale en mémoire.

| Représentation des poids | Octets nominaux par paramètre | Ce que représente l'estimation |
| --- | ---: | --- |
| FP32 | 4 | Stockage des poids en pleine précision uniquement |
| FP16 ou BF16 | 2 | Stockage des poids en précision réduite uniquement |
| 8 bits | 1 | Stockage nominal des poids basse précision |
| 4 bits | 0,5 | Valeur idéale après empaquetage, avant métadonnées |

Ces chiffres ne correspondent pas aux besoins complets du GPU. Les formats quantifiés peuvent ajouter des échelles, des points zéro ou d'autres métadonnées ; certains modules peuvent rester en précision supérieure. Les kernels, réservations de l'allocator, espaces de travail temporaires et la fragmentation consomment aussi de la mémoire.

## Séparer les postes du serving et de l'entraînement

Pour un processus de serving, commencez par les poids, le KV cache et les surcoûts du runtime. Le cache clé-valeur conserve les clés et valeurs d'attention des tokens déjà traités ; sa taille augmente avec la longueur des séquences et le nombre de séquences simultanées. Pour une séquence, une expression utile dépendant du modèle est `2 × couches × têtes KV × dimension des têtes × octets par valeur du cache × tokens en cache`. Le facteur deux correspond aux clés et aux valeurs. L'architecture, la précision du cache et les choix du moteur changent le résultat : utilisez la configuration du modèle et du moteur plutôt qu'une valeur universelle par token.

L'entraînement ajoute des postes absents de cette estimation de serving : gradients, états de l'optimiseur et activations. La taille du batch, la longueur des séquences, l'optimiseur, la précision et le checkpointing des activations les modifient. N'appliquez pas un multiplicateur d'entraînement à une estimation de serving et ne supposez pas qu'un chiffre limité aux poids les inclut.

## Utiliser l'estimation comme borne de planification

Pour un ticket de connexion synthétique en lecture seule, estimez d'abord les poids, puis ajoutez le cache correspondant à la longueur maximale prévue du prompt et de la génération ainsi qu'aux séquences simultanées. Ajoutez séparément une marge pour le runtime. Le calcul ne prédit ni le pic réellement alloué, ni la vitesse, ni une concurrence sûre : vérifiez ces points avec le modèle, le moteur et une charge représentative avant le déploiement. Gardez les documentations produit datées comme contexte récupéré, pas comme poste de mémoire.

Point de contrôle : calculez uniquement la taille des poids pour 7 milliards de paramètres en FP16. Résultat vérifiable : 14 Go décimaux, soit environ 13,0 Gio, avant le cache, le runtime et les autres allocations. Si la mémoire réellement disponible sur une carte est inférieure à cette valeur, les poids ne peuvent pas y tenir sous cette représentation. S'ils y tiennent, cela ne prouve toujours pas que le service y tiendra.

## À retenir
- Convertissez explicitement octets, Go et Gio ; la taille des poids n'est qu'une borne basse.
- Comptez séparément le cache et le runtime en serving, ainsi que les gradients, états d'optimiseur et activations en entraînement.
- Traitez une estimation comme un outil de planification, pas comme une mesure du pic de VRAM.
