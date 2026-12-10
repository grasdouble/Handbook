Une question de connexion devient difficile à traiter si le découpage sépare le titre « Codes de récupération » de ses étapes, ou détache un tableau de la note qui définit ses colonnes. Dans cette leçon, vous apprendrez à choisir des frontières qui préservent le sens avant de décider de la taille des chunks.

## Choisissez les frontières selon la structure

Traitez le chunking comme une décision de frontière, pas comme un réglage universel de splitter. Un guide produit en Markdown a déjà des titres et des listes ; gardez la section avec son titre et ne séparez pas un tableau de ses en-têtes de colonnes. Dans une transcription, le nom du speaker doit rester avec son intervention. Le HTML présente souvent des sections et des listes à préserver. Ne recourez à une découpe secondaire que si la structure manque ou qu’une section est trop longue. Le [splitter Markdown de LangChain](https://docs.langchain.com/oss/python/integrations/splitters/markdown_header_metadata_splitter) conserve la hiérarchie des titres sous forme de métadonnées ; son [splitter récursif](https://docs.langchain.com/oss/python/integrations/splitters/recursive_text_splitter) essaie les séparateurs les plus larges avant les plus fins. Les [node parsers LlamaIndex](https://docs.llamaindex.ai/en/stable/module_guides/loading/node_parsers/) proposent d’autres solutions sensibles au format.

Imaginez pour l’assistant support un guide daté avec les sections « Connexion », « Codes de récupération » et « Contacter le support ». Chaque chunk doit porter la révision source et le chemin de section. Incluez le titre dans le texte embarqué si le passage devient ambigu sans lui ; les métadonnées peuvent aider au filtrage et à la citation sans être intégrées au texte envoyé au modèle d’embedding. Préservez aussi le périmètre d’accès : ne fusionnez jamais un paragraphe public et une instruction réservée au personnel. Le nettoyage précède ce choix ; la taille maximale et le chevauchement sont des décisions distinctes, traitées dans leurs propres leçons.
Le [guide des modules de node parsers LlamaIndex](https://docs.llamaindex.ai/en/stable/module_guides/loading/node_parsers/modules/) explique comment les modules propagent le contexte parent vers les nœuds enfants.

```mermaid
flowchart LR
  A[Clean source] --> B{Recognize structure}
  B --> C[Keep section and heading]
  B --> D[Keep speaker and turn]
  B --> E[Fallback split]
  C --> F[Add source context]
  D --> F
  E --> F
  F --> G[Check size separately]
```
Ce schéma montre que le choix des frontières précède et distingue la vérification de taille.

## Inspectez les passages obtenus

Prenez un ticket synthétique de connexion, en lecture seule, et identifiez la section exacte du guide nécessaire pour y répondre. Inspectez les chunks proposés sans consulter les scores de recherche : une personne peut-elle comprendre le sujet de chaque passage, le guide et sa révision, ainsi que l’emplacement d’un tableau ou d’une instruction ? Vérifiez qu’un titre ne devient pas un chunk orphelin et qu’une découpe secondaire conserve le chemin vers sa section source. Le résultat attendu est un ensemble de passages compréhensibles séparément et dont la provenance reste intacte, pas un nombre précis de chunks.

Si un chunk a régulièrement besoin de son voisin pour être compris, revoyez sa frontière ou ajoutez le titre parent au texte. Si un passage contient deux réponses sans lien, séparez-les à leur vraie frontière structurelle au lieu d’ajouter un chevauchement arbitraire. Le guide embeddings précise que les tokens d’entrée sont facturés et plafonnés : recopier un grand volume de contexte dans chaque chunk a donc un coût. Gardez uniquement le contexte nécessaire à l’interprétation du passage. Retirez les secrets et les détails personnels d’un ticket avant d’envoyer le texte à un service d’embedding ; séparez les citations source de toute autorisation d’agir. L’assistant peut retrouver un guide et préparer une réponse, mais une personne confirme toujours toute modification conséquente d’un compte.
Le [guide embeddings d’OpenAI](https://platform.openai.com/docs/guides/embeddings) documente les limites d’entrée et la facturation par token de l’étape d’embedding.

## À retenir
- Préservez titres, tableaux, listes et tours de parole avant toute découpe secondaire.
- Associez à chaque chunk sa source, sa révision, sa section et son périmètre d’accès.
- Vérifiez qu’un passage se comprend seul avant de régler sa taille.
