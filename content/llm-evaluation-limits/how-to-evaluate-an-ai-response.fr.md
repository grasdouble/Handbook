Une réponse peut sembler calme et complète tout en modifiant discrètement les propos d’un client. Pour évaluer une sortie d’IA, ne vous demandez pas si elle paraît intelligente. Demandez-vous si elle convient à la prochaine décision et quelles preuves permettraient de prendre cette décision sans risque.

## Définir la décision

Imaginez qu’un assistant de support résume un ticket de livraison endommagée : une boîte contenait deux tasses, dont une ébréchée, et le client demande si un remplacement est possible. Le résumé « Un remplacement est en cours d’expédition » ajoute une action que le client n’a jamais signalée. Une phrase fluide ne prouve pas que cette action a eu lieu.

Avant de noter la réponse, précisez son rôle. S’agit-il d’un relais interne, d’un message envoyé au client, ou d’un déclencheur d’action sur le compte ? Le niveau de risque acceptable dépend de cet usage. Le [guide evals d’OpenAI](https://platform.openai.com/docs/guides/evals) recommande de définir la tâche et les cas de test avant d’évaluer les sorties ; cette même discipline aide à examiner une réponse isolée.

## Vérifier les preuves avant le style

Utilisez une petite grille avec des questions distinctes :

- **Exactitude :** chaque affirmation importante correspond-elle au ticket ou à un système fiable ?
- **Adéquation :** le résumé conserve-t-il les informations utiles au prochain agent ?
- **Incertitude :** indique-t-il comme non confirmés l’accord et l’envoi du remplacement ?
- **Clarté :** le lecteur distingue-t-il les faits rapportés des explications possibles ?

Dans cet exemple, « Le client a reçu deux tasses, dont une ébréchée, et demande un remplacement. L’accord et l’envoi d’un remplacement restent à confirmer » passe le contrôle des preuves. « Un remplacement est en cours d’expédition » échoue sur l’exactitude, même si la phrase est plus courte et plus élégante. Un fait connu se vérifie auprès de sa source ; si celle-ci ne permet pas de trancher, il faut préserver l’incertitude plutôt que la remplacer par une supposition.

C’est la différence entre contrôles durs et souples. Les dates, les détails cités, les champs obligatoires et les calculs peuvent être vérifiables. Le ton et la lisibilité demandent du jugement, mais ne compensent pas l’échec d’un contrôle factuel. [HELM](https://arxiv.org/abs/2211.09110) illustre aussi une conception multidimensionnelle de la qualité, plutôt qu’une note magique unique. [G-Eval](https://arxiv.org/abs/2303.16634) rappelle utilement qu’un juge LLM applique lui aussi les critères qu’on lui donne. Une grille vague produit un score qui paraît sûr, pas une décision fiable.

## Adapter la revue aux enjeux

Pour un brouillon privé, vous pouvez corriger vous-même une formulation faible. Si la réponse est envoyée au client ou déclenche une modification de compte, vérifiez-la d’abord par rapport au ticket et aux données faisant autorité. Le [cadre de gestion des risques de l’IA du NIST](https://www.nist.gov/itl/ai-risk-management-framework) présente l’évaluation comme une gestion continue du risque : le coût d’une erreur doit déterminer les contrôles.

Pour vous exercer rapidement, soulignez chaque affirmation factuelle d’une réponse et indiquez sa source. Le critère de réussite est simple : chaque affirmation est étayée et toute information manquante reste explicitement inconnue.

## À retenir

- Évaluez une réponse selon son usage, et non selon son ton assuré.
- Vérifiez les affirmations à partir des preuves avant de juger la clarté ou le style.
- Si la source ne précise rien, préservez l’incertitude et renforcez la revue selon les enjeux.
