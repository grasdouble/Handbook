
Utilisez plusieurs agents uniquement si le travail parallèle ou des rôles spécialistes distincts justifient les passages supplémentaires. Cette leçon applique ce critère à un assistant de support qui recherche dans des documents datés sur la connexion et remet un brouillon à l’équipe.

## Justifier chaque agent supplémentaire

Pour une seule recherche documentaire, un agent ou un workflow déterministe est généralement plus simple. Plusieurs agents peuvent aider si des recherches en lecture seule couvrent des collections indépendantes, ou si un spécialiste vérifie que la réponse proposée est réellement étayée. Le travail parallèle n’est utile que si les tâches sont indépendantes et que leurs résultats peuvent être combinés de façon fiable. Il ajoute aussi de la latence, des points de panne et un coût de coordination. [AutoGen](https://microsoft.github.io/autogen/stable/) et [LangGraph](https://docs.langchain.com/oss/python/langgraph/overview) proposent des motifs d’orchestration ; l’existence d’un framework ne justifie pas à elle seule une séparation.

```mermaid
flowchart TD
  A["Coordinator validates task"] --> B["Docs agent searches collection A"]
  A --> C["Docs agent searches collection B"]
  B --> D["Reviewer checks cited evidence"]
  C --> D
  D --> E["Return draft for staff review"]
```
Cet exemple comporte deux recherches bornées en lecture seule et une vérification des preuves ; il ne modifie aucun compte et n’envoie aucune réponse.

## Séparer coordination et jugement

Le coordinateur valide un plan typé, attribue uniquement des rôles connus et combine les résultats. Il ne doit ni inventer un spécialiste manquant ni rediriger discrètement une tâche vers un autre rôle. Un agent documentaire renvoie des passages avec leur source et leur date de révision ; un reviewer renvoie « étayé », « non étayé » ou « à revoir », avec ses motifs. Gardez les passages de relais petits et explicites pour que chaque rôle ne reçoive que le nécessaire. Si une recherche échoue ou qu’aucun document ne correspond, signalez cet état au lieu de fabriquer une réponse.

Traitez chaque résultat d’agent comme une proposition à vérifier, pas comme une vérité fiable. Un reviewer peut comparer les citations aux passages récupérés, mais un second modèle ne constitue pas une preuve indépendante. Avant de montrer une réponse, l’application doit vérifier les références et transmettre toute incertitude à l’équipe. Tout changement conséquent de compte reste hors de portée de ces agents et exige la confirmation d’une personne habilitée dans le parcours produit normal.

## Rendre les passages observables

Attachez un identifiant de trace à la tâche et consignez chaque rôle, référence d’entrée, état de sortie, durée et échec. Les [traces OpenTelemetry](https://opentelemetry.io/docs/concepts/signals/traces/) aident à corréler le travail entre processus ; reprenez des conventions établies plutôt que d’inventer des mesures. Évitez de journaliser le texte complet du ticket ou des données sensibles si des identifiants et références documentaires suffisent. Exercice : retirez un rôle de recherche de la liste autorisée. Le résultat vérifiable est que le coordinateur signale un rôle inconnu et s’arrête, sans improviser de remplaçant.

Choisissez plusieurs agents si le parallélisme ou une vraie spécialisation justifie les passages supplémentaires. Sinon, gardez un workflow borné : moins de composants sont plus faciles à inspecter et à maintenir.

## À retenir

- Ajoutez des agents pour un vrai parallélisme ou une spécialisation utile.
- Rendez explicites les rôles, les passages et les échecs inconnus.
- Tracez l’exécution, vérifiez les preuves et laissez les décisions conséquentes à l’équipe.
