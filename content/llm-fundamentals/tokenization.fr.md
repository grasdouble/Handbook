À la fin de cette leçon, vous devriez pouvoir décrire comment un tokenizer transforme du texte en séquence utilisable par un modèle et expliquer pourquoi le résultat varie selon le modèle. La leçon complémentaire sur les tokens définit une unité ; ici, intéressons-nous au mécanisme de conversion. Pour un assistant de support, la phrase visible du ticket n’est pas encore l’entrée numérique traitée par le modèle.

## Du texte aux identifiants du modèle

Un tokenizer applique un vocabulaire et des règles de segmentation au texte. Il peut le découper en mots entiers, sous-mots fréquents, ponctuation ou unités au niveau des octets, puis associer chaque élément à un identifiant entier. Le modèle utilise ces identifiants pour consulter des représentations vectorielles apprises avant de traiter la séquence. Le décodage reconvertit les identifiants générés en texte. La [présentation des tokenizers par Hugging Face](https://huggingface.co/docs/transformers/tokenizer_summary) décrit des composants et stratégies courants.

Les méthodes par sous-mots répondent à deux besoins : représenter compactement les suites fréquentes, tout en pouvant reconstruire les mots inconnus à partir de fragments plus petits, sans prévoir une entrée pour chaque mot possible. Avec l’encodage par paires d’octets (BPE), les unités voisines fréquentes sont fusionnées pendant l’entraînement du tokenizer ; le [papier BPE d’origine](https://aclanthology.org/P16-1162/) est une référence utile. [SentencePiece](https://github.com/google/sentencepiece) est un outil qui peut entraîner des tokenizers de sous-mots sur du texte brut, sans exiger d’espaces comme frontières entre les mots. Ce sont des approches possibles, pas la preuve que tous les tokenizers utilisent le même algorithme.

Certains modèles réservent aussi des identifiants spéciaux à des marqueurs de structure, par exemple le début ou la fin d’un message. Ce ne sont pas des mots ordinaires et leur interprétation dépend du format du modèle. Une demande de support assemblée à partir de messages avec des rôles distincts peut donc contenir des marqueurs absents d’une vue en texte brut.

## Pourquoi un même texte peut être découpé différemment

Un tokenizer est associé au vocabulaire et aux conventions d’un modèle. Un autre tokenizer peut segmenter différemment un mot anglais, un accent français, un nom de produit, un emoji ou un signe de ponctuation. Une petite retouche peut suffire, car l’algorithme reconnaît des unités apprises, pas le sens perçu par une personne. Ne transposez pas le compte d’un modèle à un autre.

Cela compte quand une application estime un coût, vérifie une limite de contexte ou prépare un lot de tickets. La requête réelle peut aussi contenir des marqueurs de message et d’autres entrées non textuelles ; utilisez donc l’outil du fournisseur correspondant au modèle et au format prévus. Le [guide de comptage des tokens d’OpenAI](https://developers.openai.com/api/docs/guides/token-counting) explique pourquoi le compte peut dépendre de la requête complète.

## Examiner le mécanisme au bon moment

Pour un ticket court, apprendre une table de fusion par cœur n’apporte presque rien. Si un ticket long atteint une limite de manière inattendue, examinez sa tokenisation avec le tokenizer du modèle visé, puis retirez le texte répétitif inutile tout en gardant les faits qui peuvent changer la réponse. Une variation du compte ne signifie pas à elle seule que le texte est plus clair ou moins clair.

Petit contrôle pratique : encodez la même phrase de ticket avec deux tokenizers disponibles, comparez les fragments et les identifiants, puis expliquez la différence de découpage. Vous avez réussi si vous pouvez montrer que les règles et le vocabulaire du tokenizer — et non une conversion universelle des mots en tokens — produisent cette différence.

## À retenir

- La tokenisation segmente le texte selon un vocabulaire propre au modèle et associe les fragments à des identifiants.
- Les règles de sous-mots, les marqueurs spéciaux et le choix du tokenizer influencent la séquence reçue par le modèle.
- Examinez le tokenizer visé quand un compte ou une limite d’entrée change votre décision.
