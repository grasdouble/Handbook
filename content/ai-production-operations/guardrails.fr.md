Un assistant prépare des résumés de tickets de connexion, mais certaines demandes doivent s’arrêter avant l’affichage d’un brouillon. Un **garde-fou** associe un contrôle à une réponse prévue en cas d’échec. Vous allez placer ces contrôles avant le modèle, autour de la consultation d’un outil, puis avant l’affichage, pour éviter des défaillances différentes.

## Placer les contrôles au bon endroit

```mermaid
flowchart TD
  Input["Contrôler la requête"] --> Model["Demander un brouillon"]
  Model --> Tool{"Consultation demandée ?"}
  Tool -->|Oui| Gate["Autoriser et valider la lecture"]
  Gate -->|Autorisée| Model
  Gate -->|Refusée| Review["Arrêter ou transmettre"]
  Tool -->|Non| Output["Contrôler le brouillon"]
  Output -->|Valide| Display["Afficher le brouillon"]
  Output -->|Invalide| Review
  Input -->|Invalide| Review
```

C’est l’application, et non le modèle, qui décide de lancer une consultation ou d’afficher un brouillon.

Avant le modèle, vérifiez le format et la taille, retirez les champs inutiles et refusez les pièces jointes non prises en charge. Pour un outil, n’autorisez que les opérations de lecture prévues, vérifiez les paramètres et contrôlez l’accès au dossier précis. Après le modèle, validez le type des champs et vérifiez que les références désignent des extraits effectivement consultés et autorisés. Une référence valide ne prouve pas que l’extrait justifie l’affirmation.

Fixez un nombre maximal de consultations et un délai pour l’ensemble de la demande. Même des lectures autorisées peuvent retarder le brouillon. Si une limite est atteinte, passez la main au lieu de relancer le modèle.

## Prévoir une réponse sûre à chaque échec

Une entrée invalide peut déclencher un message indiquant le format pris en charge. Une consultation non autorisée ne doit pas être exécutée. Un brouillon aux sources invérifiables peut être masqué ; la personne continue dans l’interface de support habituelle. Vous pouvez retenter une génération en cas d’erreur de format, avec une limite, mais réessayer n’accorde aucune permission. Prévoyez aussi ce que la personne verra si un contrôle devient indisponible.

Utilisez des règles déterministes pour les contraintes précises, comme les champs, la taille ou les droits. Un classificateur peut signaler un écart à la politique, mais il peut laisser passer un cas dangereux ou bloquer une demande légitime. Il ne remplace ni les autorisations ni le jugement humain dans les cas ambigus. [NeMo Guardrails](https://docs.nvidia.com/nemo/guardrails/latest/index.html) peut organiser ces contrôles sans décider de vos règles à votre place.

## Vérifier le cas rejeté

Soumettez au contrôle un brouillon bien structuré qui cite une source non renvoyée pour ce ticket. Attendez qu’aucun brouillon ne s’affiche et qu’un motif comme `unknown_source` soit enregistré sans copier le texte. Essayez ensuite une source autorisée qui n’étaye pas l’affirmation : la validité de son identifiant ne doit pas être présentée comme une vérification factuelle. Examinez les défaillances manquées et les blocages injustifiés.

## À retenir

- Placez chaque contrôle là où l’application peut encore prévenir la défaillance.
- Définissez le comportement en cas de rejet ou d’indisponibilité.
- Testez aussi les refus ; format, autorisation et exactitude sont trois vérifications distinctes.
