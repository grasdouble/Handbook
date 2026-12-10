L’évaluation continue est le rythme opérationnel des contrôles déjà choisis et calibrés, pas une autre façon de concevoir des grilles ou des tests. Quand le prompt, le modèle, la configuration de recherche ou un guide daté de l’assistant support change, relancez les contrôles existants pertinents en les comparant à la référence acceptée. Pour choisir et valider des contrôles automatisés, consultez [l’évaluation automatisée des LLMs](https://handbook.grasdouble.fr/llm-evaluation-limits/automated-llm-evaluation/).

## Choisir quand relancer les contrôles existants

Relancez les contrôles après une modification susceptible de changer le comportement : nouveau prompt ou modèle/fournisseur ; évolution de la recherche, de l’indexation, des règles ou des sources datées ; modification du prétraitement ou de l’assemblage de la réponse. Associez chaque déclencheur au plus petit sous-ensemble pertinent, puis élargissez à toute la suite si plusieurs composants ou un comportement partagé changent. Une exécution périodique prévue peut également révéler une dérive qu’aucun changement isolé n’explique.

Le monitoring opérationnel fournit des signaux, pas des verdicts de qualité : hausse des échecs de recherche, nouveau mélange de types de questions, corrections répétées du personnel ou incident. Notez la période et la catégorie concernées, puis utilisez ce signal pour choisir les contrôles existants à relancer. Distinguez les alertes métriques des résultats d’évaluation : une tendance dans un tableau de bord ne prouve pas à elle seule une baisse de qualité des réponses.

## Comparer à la référence acceptée

Comparez chaque exécution à la dernière référence acceptée, avec les mêmes cas et une configuration comparable. Notez les versions du modèle, du prompt, de la recherche ou de l’index, des sources et du jeu de cas afin de contextualiser tout changement de score. Examinez les échecs par catégorie pertinente — langue, famille de questions ou révision du guide — et vérifiez si l’effet persiste avant de décider. Convenez localement des personnes qui peuvent bloquer une release, accepter une régression limitée ou demander davantage de preuves ; aucun seuil n’est universel.

```mermaid
flowchart LR
    Change[Changement produit ou signal de monitoring] --> Checks[Relancer les contrôles existants pertinents]
    Checks --> Compare[Comparer à la référence acceptée]
    Compare --> Triage{Régression confirmée ?}
    Triage -- Non --> Record[Consigner résultat et décision]
    Triage -- Oui --> Owner[Attribuer impact et responsable]
    Owner --> Hold[Avant release : bloquer la version]
    Owner --> Live[Après release : contenir, corriger ou revenir en arrière]
```
Légende : relancez les contrôles existants après un changement ou un signal opérationnel ; attribuez un responsable et une décision aux régressions confirmées.

## Entretenez la boucle

Après le déploiement, le monitoring, les retours du personnel et les incidents déclenchent des contrôles ciblés, sans les remplacer. N’ajoutez des exemples issus de la production qu’après une revue de confidentialité et la suppression ou transformation des identifiants et détails sensibles, avec des règles d’accès et de conservation ; ne recopiez jamais les tickets bruts dans les stockages d’évaluation. Gardez un jeu de régression figé pour les comparaisons et un échantillon récent distinct, renouvelé et relu. Vérifiez que l’ensemble reste représentatif des langues, types de questions et révisions des sources, au lieu de refléter uniquement le dernier incident. Consignez versions, échecs, responsable et décision. Si une régression en production est confirmée, limitez son impact, suspendez ou annulez la modification concernée, ou utilisez le processus manuel documenté.

## À retenir

- Relancez les contrôles existants après un changement pertinent ou un signal ; ciblez le comportement susceptible d’avoir changé.
- Conservez une comparaison figée ainsi que des cas récents représentatifs, issus d’une revue respectueuse de la vie privée.
- Examinez les régressions par rapport à la référence acceptée et attribuez un responsable ainsi qu’une décision de blocage, de correction ou de retour arrière.