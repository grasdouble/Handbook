Un assistant interne de support doit résumer des tickets de connexion, sans laisser le modèle modifier un compte. La quantification peut réduire le stockage des poids, mais elle ne garantit ni la même qualité de sortie, ni la mémoire complète du runtime, ni la vitesse. Cette leçon vous aide à comparer les représentations sans confondre largeur nominale des bits et résultat de déploiement.

## Modifier la représentation des poids, puis évaluer

La quantification représente les poids avec moins de bits, souvent à l'aide d'échelles et d'autres métadonnées qui permettent de retrouver les valeurs compactes pendant le calcul. Un format de poids en 8 ou 4 bits décrit le stockage, pas nécessairement la précision de chaque calcul : certaines couches ou opérations intermédiaires peuvent rester en précision supérieure. La mémoire réelle dépend du format et de l'implémentation. Quatre bits correspondent nominalement à un demi-octet par paramètre après empaquetage, mais cela ne promet pas qu'un modèle complet occupera exactement cette taille.

| Option | Périmètre à comprendre | Vérification à faire |
| --- | --- | --- |
| Référence FP16 | Représentation des poids en 16 bits | À garder comme point de comparaison |
| bitsandbytes 8 bits | Chargement basse précision dans Transformers | Vérifier mémoire nécessaire et comportement sur tâche |
| NF4 4 bits | Format 4 bits employé dans les workflows QLoRA | Tester le modèle et le runtime exacts |
| AWQ | Quantification des poids sensible aux activations | Vérifier calibration et prise en charge du moteur |
| GGUF Q4 ou Q8 | Variantes quantifiées dans un artefact GGUF | Vérifier le runtime llama.cpp et la cible choisis |

La [documentation bitsandbytes](https://huggingface.co/docs/transformers/quantization/bitsandbytes) décrit les options de chargement dans Transformers. [QLoRA](https://arxiv.org/abs/2305.14314) utilise NF4 dans son approche d'entraînement ; NF4 est un format précis, pas un synonyme de toutes les quantifications en quatre bits. [AWQ](https://arxiv.org/abs/2306.00978) est une méthode distincte. [GGUF](https://github.com/ggml-org/llama.cpp/blob/master/docs/gguf.md) est un format de fichier modèle, et [llama.cpp](https://github.com/ggml-org/llama.cpp) un runtime qui le prend en charge ; aucun de ces termes ne garantit à lui seul une vitesse ou une qualité donnée.

```mermaid
flowchart TD
    A["Garder une référence FP16"] --> B{"Les poids tiennent avec marge ?"}
    B -->|Oui| C["Évaluer la référence"]
    B -->|Non| D["Tester un format basse précision pris en charge"]
    D --> E["Évaluer les mêmes cas de support"]
    C --> F{"Qualité et latence acceptables ?"}
    E --> F
    F -->|Oui| G["Consigner format et configuration"]
    F -->|Non| H["Revenir en arrière ou changer de déploiement"]
```
Ce parcours garde une référence et vérifie la charge réelle de support avant le choix d'un format.

## Comparer sur la même tâche de support

Pour chaque option, utilisez la même révision de modèle, le même ticket de connexion synthétique en lecture seule, les mêmes documents produit datés, le même prompt et les mêmes réglages de génération. Vérifiez que le résumé cite la bonne version du document, conserve les incertitudes, respecte le format demandé et ne prétend pas avoir modifié un compte. Une personne doit confirmer tout changement important. Ajoutez un contexte documentaire plus long et des cas en français comme en anglais si l'assistant doit les gérer ; un exemple bref ne suffit pas à démontrer l'équivalence.

Consignez la configuration du modèle et de quantification, le moteur, la mémoire réellement disponible, les limites de prompt et de sortie ainsi que le jeu d'évaluation. Ce sont des paramètres à documenter, pas des preuves qu'un format économise toujours un pourcentage fixe ou entraîne une perte de qualité définie. Rejetez une option si des cas requis se dégradent ou si elle dépasse les budgets de mémoire ou de latence. Si aucun format testé ne convient, gardez la référence et réexaminez le modèle ou le matériel au lieu d'abaisser silencieusement le niveau de qualité.

## À retenir
- La quantification modifie la représentation des poids ; les bits nominaux ne correspondent pas à toute la mémoire du runtime.
- NF4, AWQ et GGUF désignent des formats ou méthodes différents, pas des garanties de qualité interchangeables.
- Comparez les options sur des cas de support représentatifs identiques et gardez une validation humaine.
