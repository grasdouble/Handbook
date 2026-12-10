Votre assistant support doit répondre aux questions de connexion à partir de guides produit datés, pas de vieilles copies oubliées dans son index. Dans cette leçon, vous apprendrez à rendre une mise à jour d’index reproductible : reconnaître un contenu inchangé, écrire une nouvelle version sans risque et conserver assez de traces pour expliquer un résultat.

## Versionnez le contenu réellement indexé

Traitez chaque révision d’un document comme une entrée du pipeline, pas comme une ligne à écraser à l’aveugle. Extrayez et normalisez prudemment le texte, puis calculez son empreinte en incluant toute version du traitement susceptible de changer le résultat. Si le texte et le traitement n’ont pas changé, réutilisez l’index existant ; une modification du titre, de la règle d’extraction ou du découpage peut néanmoins exiger une nouvelle génération même si le fichier source est identique. Le [guide embeddings d’OpenAI](https://platform.openai.com/docs/guides/embeddings) explique les limites d’entrée et la facturation par token ; son [guide des rate limits](https://platform.openai.com/docs/guides/rate-limits) aide à planifier des lots bornés plutôt qu’un envoi sans limite.

Séparez l’identité de la source de celle de sa révision. Un identifiant stable indique de quel guide il s’agit ; une empreinte de révision indique quel contenu a produit les vecteurs. L’identifiant d’un chunk doit être stable dans cette révision et conserver sa source, sa section ou sa page, ainsi que l’empreinte du contenu. N’inscrivez pas de secrets, de détails privés de tickets ni d’autres données sensibles dans les métadonnées recherchables. Gardez l’URL source et la date d’effet pour retrouver le guide daté utilisé par une réponse support.

La séquence de mise à jour sûre est la suivante : préparer la nouvelle génération, calculer les embeddings et écrire ses chunks, confirmer la réussite de toutes les écritures, puis activer cette génération et retirer l’ancienne. Si votre store ne propose pas de bascule atomique, utilisez un filtre de version ou un manifeste temporaire afin de ne pas présenter une mise à jour partielle comme complète. Ne supprimez pas les anciens chunks avant que le remplacement soit prêt : un lot en échec ne doit pas laisser le support sans index.

```mermaid
flowchart LR
  A[Source revision] --> B[Normalize and hash]
  B --> C{Content changed?}
  C -- No --> D[Keep active index]
  C -- Yes --> E[Split and embed]
  E --> F[Write new generation]
  F --> G[Activate and retire old]
```
Ce flux sépare la détection du changement de la publication d’une génération d’index complète.

## Vérifiez avec un ticket synthétique

Utilisez un ticket synthétique de connexion, en lecture seule, qui demande quel guide daté s’applique à un problème de récupération de compte. Vérifiez d’abord que le retraitement d’un guide inchangé ne déclenche pas de calcul d’embeddings inutile. Modifiez ensuite une phrase sans conséquence ou la date d’effet dans votre copie de test, puis vérifiez que la nouvelle génération contient la version modifiée, porte la nouvelle empreinte et ne renvoie plus l’ancien chunk comme contenu courant. Conservez l’ancienne version pour le retour arrière ou l’audit conformément à vos règles de rétention.

Le guide [Qdrant sur les points](https://qdrant.tech/documentation/manage-data/points/) décrit les identifiants explicites ; les [consignes d’upsert Pinecone](https://docs.pinecone.io/guides/index-data/upsert-data) expliquent la mise à jour des enregistrements par identifiant. Ces mécanismes ne remplacent pas la gestion du cycle de vie des versions : la stabilité des identifiants, le retrait des chunks périmés et une frontière claire d’activation restent à votre charge. Comparez les identifiants de chunks attendus pour une révision aux identifiants présents, y compris ceux des chunks supprimés après une modification. Si un guide raccourcit, son ancien dernier chunk ne doit pas rester dans l’index simplement parce que la nouvelle version en comporte moins.

## À retenir
- Empreintez le contenu normalisé et les paramètres de traitement pour détecter les vrais changements.
- Publiez une génération complète avant de retirer l’ancienne.
- Conservez les dates source et la filiation des révisions pour tracer les réponses.
