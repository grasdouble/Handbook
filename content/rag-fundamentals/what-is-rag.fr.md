Quand un membre du personnel demande : « J’ai changé de téléphone ; comment me connecter ? », un assistant de support doit retrouver la consigne de récupération actuelle, pas inventer une réponse sûre d’elle à partir de données anciennes. Cette leçon explique ce que fait la génération augmentée par récupération (RAG), le parcours d’une demande et les cas où elle convient mieux qu’une modification du modèle.

## Le principe : chercher, puis générer

Le RAG combine deux étapes. La **récupération** recherche dans une collection externe les passages utiles à la question. La **génération** fournit ces passages à un modèle de langage, qui rédige une réponse à partir d’eux. Le [papier fondateur sur le RAG](https://arxiv.org/abs/2005.11401) décrit cette association d’un générateur et de connaissances récupérées ; dans un produit, la collection peut contenir des pages d’aide datées ou des procédures internes approuvées.

Imaginez un assistant interne qui a accès aux guides de connexion publiés et à un ticket synthétique consultable en lecture seule. Une personne demande comment récupérer son accès après avoir remplacé son téléphone. Le système récupère la page actuelle sur la récupération du second facteur, inclut son titre, sa date et sa source dans le prompt, puis demande au modèle d’expliquer les étapes documentées. Une personne doit confirmer tout changement important au compte ; ni la récupération ni la génération ne l’effectuent.

## Ce qui se passe avant la réponse

Les documents sont préparés pour la recherche, souvent en découpant les pages longues en passages appelés **chunks**, puis en ajoutant des métadonnées comme le produit, la langue, la date ou le périmètre d’accès. Avec une recherche sémantique, un [embedding](https://platform.openai.com/docs/guides/embeddings) représente chaque passage par un vecteur ; la question est représentée de la même façon, et un moteur cherche les candidats proches. D’autres méthodes de récupération s’appuient sur les termes exacts. Le modèle reçoit seulement les passages sélectionnés : il n’absorbe pas automatiquement tous les documents.

Le texte récupéré est une preuve à examiner, pas une garantie de vérité. Si l’index contient encore la consigne de l’an dernier, si la personne n’a pas les droits requis, ou si le paragraphe pertinent a été séparé de sa réserve, la réponse peut être fausse. Conservez la provenance et les dates, appliquez les droits d’accès pendant la recherche et autorisez l’assistant à dire que les passages fournis ne répondent pas à la question.

## Ce que le RAG n’est pas

Le RAG ne réentraîne pas le modèle et ne lui apprend pas durablement un nouveau fait. Mettre à jour la source et répercuter cette mise à jour dans l’index modifie ce qui peut être récupéré ; cela ne change pas les paramètres du modèle. Si une équipe veut un ton ou un format de sortie plus régulier, le [fine-tuning](https://platform.openai.com/docs/guides/fine-tuning) peut agir sur ce comportement, mais ne remplace pas la recherche de la politique du jour. Quelques faits stables peuvent simplement être placés dans un prompt soigneusement maintenu.

Le RAG ne supprime pas non plus les hallucinations. Le modèle peut mal interpréter une preuve correcte, et une réponse plausible peut aller au-delà de ce que les passages permettent d’affirmer. Pour les consignes de connexion, citez la page datée et demandez à une personne de confirmer les changements importants au lieu de les déclencher automatiquement.

## Quand l’utiliser

Choisissez le RAG si les réponses dépendent de documents contrôlés qui changent, sont privés ou doivent pouvoir être vérifiés. Il est particulièrement utile quand le fait pertinent se trouve dans un ensemble de documents et qu’on ne peut pas nommer le document à l’avance. Évitez un service de récupération pour quelques faits courts et stables qui tiennent clairement dans un prompt. Dans les deux cas, vérifiez que la source est actuelle, que la personne a le droit de la consulter et que la réponse reste dans les limites des preuves.

## À retenir

- Le RAG récupère des passages, puis les fournit au modèle pour rédiger une réponse.
- Il apporte du contexte au moment de la réponse ; il ne modifie pas l’entraînement.
- La récupération facilite l’accès aux preuves, sans garantir leur exactitude ni le jugement du modèle.
