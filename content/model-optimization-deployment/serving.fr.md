Un assistant interne de support reçoit un ticket de connexion synthétique en lecture seule et une documentation produit datée, puis renvoie un brouillon de résumé à faire relire. Le calcul effectué par le modèle est l'inférence ; exploiter cette capacité comme un produit fiable est le serving. Cette leçon clarifie la frontière entre les deux.

## Le serving dépasse l'inférence

L'inférence calcule une réponse à partir d'une entrée. Le serving exploite l'endpoint autour de ce calcul : il reçoit les requêtes, applique des règles d'accès et des limites d'entrée, met le travail en file, gère les timeouts, signale l'état de santé et renvoie une réponse. Il faut aussi choisir le déploiement et le versionnement afin de savoir quel modèle a traité une requête. Aucune de ces responsabilités ne rend la réponse correcte ; l'application doit présenter le résumé comme un brouillon, puis une personne confirme tout changement important de compte.

Commencez par un serveur de modèles adapté à la cible plutôt que par une plateforme inventée. La documentation du [serving en ligne vLLM](https://docs.vllm.ai/en/latest/serving/online_serving.html) décrit une option pour GPU. L'[API d'Ollama](https://docs.ollama.com/openai) fournit une interface pour un usage local, tandis que [llama.cpp](https://github.com/ggml-org/llama.cpp) convient notamment aux runtimes fondés sur GGUF. Leurs fonctions et configurations prises en charge diffèrent ; une forme d'API qui ressemble à celle d'un autre serveur ne rend pas leur comportement opérationnel identique.

```mermaid
flowchart LR
    A["Ticket et documents datés"] --> B["Authentifier et limiter la requête"]
    B --> C["Endpoint de serving"]
    C --> D["Inférence du modèle"]
    D --> E["Brouillon de résumé"]
    E --> F["Relecture humaine"]
    F --> G["Confirmer le changement important si nécessaire"]
```
Le flux sépare la frontière de serving, le calcul du modèle et la confirmation humaine.

## Définir ce que signifie « sain »

Un processus en cours d'exécution peut rester incapable de traiter des requêtes utiles. Les sondes Kubernetes de [démarrage, de disponibilité et de vivacité](https://kubernetes.io/docs/tasks/configure-pod-container/configure-liveness-readiness-startup-probes/) répondent à des questions différentes sur le cycle de vie ; la disponibilité est particulièrement pertinente pour décider si une charge peut recevoir du trafic. Une vérification peu coûteuse de l'endpoint peut établir que le serveur répond, sans prouver que les résumés générés satisfont aux exigences. Définissez séparément une vérification applicative sûre et limitée si vous devez tester la génération.

Fixez des longueurs maximales de prompt et de sortie, des délais d'attente et une politique de concurrence ou de file adaptée au produit. Consignez un identifiant de requête, la latence, la révision du modèle et le nombre de tokens, sans conserver inutilement le contenu des tickets ni d'autres données sensibles. Si un fallback existe, décidez à l'avance si son modèle et son comportement sont acceptables ; un basculement silencieux vers un autre modèle peut changer le résumé. La [Models API](https://platform.openai.com/docs/api-reference/models/list) est un exemple d'endpoint de liste des modèles, pas une garantie complète de santé.

Point de contrôle : si le serveur répond à une demande de liste des modèles sans avoir généré de résumé de support, qu'est-ce qui est démontré ? Seulement que l'endpoint a répondu à cette demande. Cela ne démontre ni la disponibilité de la génération, ni la qualité du résumé, ni un processus sûr de changement de compte. Gardez ces affirmations distinctes dans le runbook.

## À retenir
- L'inférence calcule une sortie ; le serving exploite l'endpoint et son cycle de vie.
- Définissez explicitement disponibilité, limites, observabilité et comportement de secours.
- Renvoyez les résumés de support pour validation humaine ; un processus sain ne prouve pas une réponse correcte.
