Un assistant interne transforme un ticket de connexion et une documentation produit datée en brouillon de résumé de support. L’inférence est le calcul du modèle pour cette requête, pas tout le service qui reçoit et gère les demandes. La leçon [Comment un LLM génère-t-il du texte ?](/llm-architecture/how-does-an-llm-generate-text/) explique la boucle de génération ; ici, vous allez localiser les délais avant et pendant cette boucle.

## Suivre une requête d'inférence

Pour un modèle de langage autorégressif, l'inférence comporte généralement deux étapes. Pendant le prefill, le modèle traite les tokens d'entrée et construit l'état d'attention. Pendant le decode, il génère les tokens de sortie un à un en réutilisant l'état mis en cache. Une entrée plus longue peut prolonger le prefill et retarder le premier token. Une fois la génération commencée, la vitesse du decode détermine à quelle vitesse le reste du résumé arrive. La [documentation NVIDIA sur la métrique TTFT](https://docs.nvidia.com/nim/benchmarking/llm/latest/metrics.html) décrit le temps jusqu'au premier token et son lien avec le traitement du prompt.

```mermaid
flowchart LR
    A["Ticket et contexte daté"] --> B["Prefill des tokens d'entrée"]
    B --> C["Lire et mettre à jour le KV cache d'attention"]
    C --> D["Décoder le prochain token en boucle"]
    D --> C
    D --> E["Renvoyer le brouillon de résumé"]
```
Le diagramme montre le prefill puis le decode répété avec l'état d'attention mis en cache.

Le KV cache consomme de la mémoire à mesure que les tokens s'accumulent, et chaque séquence simultanée a son propre état de cache. Ce poste s'ajoute aux poids du modèle. Des prompts plus longs peuvent donc affecter à la fois le temps jusqu'au premier token et la mémoire. Réutiliser tout le contexte produit daté peut rendre le prompt de support inutilement long ; récupérez uniquement les éléments pertinents et gardez le ticket synthétique et en lecture seule. Ne supprimez pas un contexte nécessaire à un résumé fidèle dans le seul but d'améliorer une métrique.

## Séparer les symptômes d'inférence et de serving

Les métriques d'inférence décrivent le calcul du modèle : le temps jusqu'au premier token, l'intervalle entre tokens de sortie et le débit en tokens générés répondent à des questions différentes. Le serving ajoute l'attente en file, les limites de requêtes, le batching, le réseau et l'ordonnancement. Une longue attente avant le premier token peut venir du prefill ou d'une file ; une sortie lente après le premier token peut signaler le decode ou une contention de ressources partagées. Ce sont des hypothèses à examiner, pas des diagnostics déduits d'une seule métrique.

Quand des requêtes se chevauchent, le continuous batching peut améliorer l'utilisation du GPU, mais la politique de batching et l'attente en file peuvent aussi modifier la latence de chaque requête. Le [guide d'optimisation vLLM](https://docs.vllm.ai/en/stable/configuration/optimization/) décrit les réglages pertinents du moteur. Pour une machine locale, [llama.cpp avec GGUF](https://huggingface.co/docs/hub/gguf-llamacpp) est une autre voie de déploiement. Si le problème vient de la mémoire des poids, la [quantification bitsandbytes](https://huggingface.co/docs/transformers/quantization/bitsandbytes) modifie leur représentation ; elle ne corrige pas à elle seule les prompts longs ou les files d'attente.

Point de contrôle : pour un résumé de support lent, demandez d'abord si le délai se situe avant le premier token, entre les tokens ou avant l'arrivée de la requête à l'inférence. Examinez ensuite séparément la longueur du prompt, la pression sur le cache et l'attente en file. Comparez le même ticket synthétique et les mêmes documents datés avec les mêmes réglages ; ne prétendez pas à un gain de vitesse sans mesure sur le moteur et la charge visés. Toute modification importante de compte reste soumise à une confirmation humaine.

## À retenir
- L'inférence comprend le prefill de l'entrée et le decode de la sortie ; le serving gère aussi les requêtes et les files.
- La longueur du prompt modifie le prefill et le cache ; la concurrence modifie le cache et l'ordonnancement.
- Diagnostiquez par phase de latence et vérifiez les changements sur la charge visée.
