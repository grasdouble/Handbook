À la fin de cette leçon, vous devriez pouvoir reconnaître quand une limite fixe du nombre de candidats est utile et ce qu’elle ne peut pas contrôler. Un assistant de support peut déjà produire des réponses sensées, tout en choisissant parfois une suite peu probable. Le top-k limite le nombre de tokens suivants admissibles à chaque étape ; c’est un plafond numérique, pas un moyen d’imposer des faits ou un format de réponse.

## Un plafond fixe sur les candidats

Le modèle attribue des scores aux tokens suivants possibles. Le top-k ne conserve que les `k` candidats les mieux notés, puis la méthode de décodage choisit parmi ceux qui restent. Le plafond garde le même nombre, même lorsque la distribution des probabilités change d’une étape à l’autre. Avec un `k` faible, les options moins bien classées deviennent indisponibles ; avec un `k` plus élevé, davantage de choix du modèle restent possibles. La [documentation de génération Hugging Face](https://huggingface.co/docs/transformers/en/main_classes/text_generation) décrit ce réglage dans Transformers.

C’est différent du top-p, qui conserve des candidats jusqu’à atteindre une masse cumulée de probabilité choisie. Le top-k peut convenir quand vous souhaitez une liste restreinte de taille fixe ; le top-p adapte cette taille à la distribution de chaque étape. Aucun des deux n’est automatiquement meilleur, et aucun ne fournit les informations manquantes sur un ticket.

Dans la génération Transformers habituelle, le top-k est un réglage d’échantillonnage : si `do_sample` est désactivé, le modifier n’a pas l’effet d’échantillonnage attendu. Les API fournisseurs varient également : certaines exposent ce réglage, certaines le renomment, et d’autres ne l’autorisent pas pour un modèle donné. Consultez le [guide des paramètres Vertex AI](https://cloud.google.com/vertex-ai/generative-ai/docs/learn/prompts/adjust-parameter-values) ou la documentation de votre endpoint précis avant de reprendre un preset.

```python
outputs = model.generate(
    **inputs,
    do_sample=True,  # active l’échantillonnage
    top_k=40,        # conserve au plus 40 candidats pour le token suivant
    max_new_tokens=120,
)
```
Cet exemple Transformers montre que le top-k n’intervient que si l’échantillonnage est activé ; il ne recommande pas une valeur universelle.

## Tester le plafond sans le prendre pour une garantie

Pour l’assistant de support, vérifiez d’abord que les faits du ticket, la politique et le format de réponse sont clairs. Si la réponse principale est bonne mais que les choix de candidats produisent parfois des suites distrayantes, testez une valeur de top-k prise en charge en gardant le prompt et les autres réglages fixes. Évaluez plusieurs sorties selon les mêmes critères : chacune préserve-t-elle les faits sur la réinitialisation du mot de passe et évite-t-elle de promettre une résolution non vérifiée ? Si le format ou les faits posent problème, corrigez le schéma ou les sources au lieu de réduire la liste de tokens.

Un `k` faible ne veut pas dire « sûr », et le top-k ne peut pas limiter de façon fiable le modèle à des actions ou des mots approuvés. Utilisez des validateurs de sortie, des contrôles de politique et de la modération pour ces exigences. Le [guide Vertex AI sur l’IA responsable](https://cloud.google.com/vertex-ai/generative-ai/docs/learn/responsible-ai) présente les garde-fous séparément des réglages d’échantillonnage.

## À retenir

- Le top-k limite chaque ensemble de candidats au token suivant à un nombre fixe d’options bien classées.
- Il n’est utile que si l’échantillonnage est actif et si le modèle prend ce réglage en charge.
- Il ne valide ni le format ni les faits, et ne rend pas une sortie sûre.
