À la fin de cette leçon, vous devriez pouvoir décrire comment un LLM génératif transforme une entrée en réponse. Imaginons qu’un assistant de support rédige une réponse à un ticket concernant une réinitialisation de mot de passe refusée. Un modèle auto-régressif ne produit pas toute la réponse en une seule étape cachée : il prédit et ajoute le token suivant à plusieurs reprises jusqu’à l’arrêt de la génération.

## Du texte d’entrée aux scores du prochain token

Un tokenizer convertit la demande en identifiants de tokens que le modèle peut traiter. Un modèle de génération de texte utilise ces représentations et le contexte disponible pour calculer des scores pour les tokens suivants possibles. La [présentation des tokenizers par Hugging Face](https://huggingface.co/docs/transformers/tokenizer_summary) décrit l’étape texte-vers-tokens ; la [documentation GPT-2](https://huggingface.co/docs/transformers/model_doc/gpt2) donne un exemple concret de modèle de langage causal.

Dans un modèle **causal**, un masque empêche chaque position d’utiliser des tokens futurs. Pendant la génération, le modèle s’appuie sur le prompt et sur les tokens déjà produits pour estimer ce qui pourrait suivre. Une règle de décodage choisit le candidat le mieux noté ou échantillonne parmi les candidats admissibles. Le comportement dépend de réglages comme la température ou un filtre de candidats ; ils modifient le choix, pas les informations dont le modèle dispose. Le [papier Transformer d’origine](https://arxiv.org/abs/1706.03762) décrit le masque causal comme un élément du décodeur. D’autres formes de Transformers peuvent utiliser d’autres masques d’attention : « Transformer » ne signifie donc pas toujours « causal ».

```mermaid
flowchart TD
  A[Texte de la demande] --> B[Tokenizer crée les identifiants]
  B --> C[Le modèle lit le contexte disponible]
  C --> D[Scores des candidats suivants]
  D --> E[Le décodage choisit un token]
  E --> F[Ajout du token à la séquence]
  F --> G{Condition d’arrêt atteinte ?}
  G -->|Non| C
  G -->|Oui| H[Texte généré renvoyé]
```
Le schéma montre la boucle répétée de prédiction du prochain token dans une génération auto-régressive.

## La boucle s’arrête, mais ne vérifie pas la réponse

La génération peut s’arrêter à un token de fin, à une séquence d’arrêt configurée ou à une limite de sortie. Une limite peut couper une phrase ou un résultat structuré ; l’application doit donc distinguer une réponse terminée d’une réponse tronquée. En streaming, du texte partiel peut apparaître avant la fin du modèle : ne le traitez pas comme une réponse définitive.

Pour le ticket de support, le modèle peut produire un brouillon convaincant qui invente une solution ou oublie que les e-mails de réinitialisation arrivent déjà. Il optimise une suite plausible, sans vérifier de lui-même l’état du compte ni les règles de support. Fournissez des sources pertinentes dans le contexte, exigez un format clair au besoin et validez les affirmations ou actions à partir de données fiables. Le [guide OpenAI sur les hallucinations des modèles de langage](https://openai.com/index/why-language-models-hallucinate/) explique pourquoi fluidité et fiabilité factuelle sont deux objectifs différents.

## À retenir

- Un modèle de langage causal prédit un token, l’ajoute et recommence jusqu’à une condition d’arrêt.
- Les réglages de décodage modifient le choix des tokens ; ils n’apportent pas les preuves manquantes.
- Une réponse terminée ou fluide doit quand même être vérifiée si ses affirmations comptent.
