Un assistant interne de support doit expliquer comment se connecter après un changement de téléphone. La politique a changé la semaine dernière et la réponse doit avoir une source ; réentraîner le modèle n’est pas le premier réflexe. Cette leçon vous aide à décider quand la génération augmentée par récupération (RAG) justifie ses composants supplémentaires et quand un prompt ou une autre méthode suffit.

## Donner une source aux connaissances qui changent

Le RAG récupère des passages dans une collection contrôlée et les ajoute au contexte du modèle pour une réponse. La source peut être mise à jour indépendamment du modèle ; c’est pourquoi le [papier fondateur sur le RAG](https://arxiv.org/abs/2005.11401) décrit la récupération comme une connaissance externe. Pour la question de connexion, l’assistant peut chercher le guide de récupération actuel et daté au lieu de dépendre de ce que le modèle a peut-être appris pendant son entraînement.

Cette distinction compte pour les documents privés ou souvent révisés : procédures internes, documentation de support, notes produit ou politiques. La capacité générale du modèle à manier le langage aide à expliquer un passage, mais ne lui donne pas accès en direct au manuel de l’entreprise. Une page récupérée donne aussi au responsable de la vérification des éléments concrets — titre, version, date d’effet et passage utilisé — plutôt qu’une réponse simplement plausible. Même avec une source, un LLM peut omettre ou mal interpréter un détail ; voir la leçon publiée sur [les limites des LLM](/llm-evaluation-limits/llm-limitations/).

## Le choisir pour les preuves, pas comme remède universel

Le RAG est intéressant lorsqu’un grand ensemble de documents changeants contient la réponse, que les utilisateurs ont besoin de citations ou que l’accès doit respecter les permissions documentaires. Il n’est utile que si l’ingestion et la recherche préservent le bon contenu. Par exemple, l’assistant doit retrouver le guide actuel pour une personne autorisée, et non une page périmée ou un document réservé à une autre équipe. Gardez le ticket synthétique en lecture seule et demandez à une personne de confirmer toute action sur le compte : trouver une consigne ne donne pas le droit de l’exécuter.

La récupération n’est pas automatiquement plus précise qu’un prompt court. Un passage faux, ancien, incomplet ou non autorisé peut induire le modèle en erreur, qui peut aussi exagérer ce que dit le texte. Conservez la provenance, vérifiez que l’index reflète la dernière révision de la source et examinez le passage récupéré. Si aucun passage approuvé ne répond, indiquez que la collection ne permet pas de trancher : une recherche infructueuse ne prouve pas qu’un fait est faux. Ne comblez pas ce manque avec un souvenir non vérifié du modèle.

## Comparer les solutions plus simples

Si l’assistant n’a besoin que de quelques faits stables, placez-les dans un prompt ou une petite table de référence. Vous évitez ainsi l’indexation et pouvez relire tout le contexte facilement. Si le besoin principal est un style cohérent, un format de réponse ou un comportement de tâche, le [fine-tuning](https://platform.openai.com/docs/guides/fine-tuning) peut être pertinent ; il ne rend pas les faits privés changeants fiables et disponibles au moment de la réponse. Une grande fenêtre de contexte peut aider lorsqu’une personne a déjà choisi un petit ensemble connu de documents à comparer intégralement ; cette décision plus précise est abordée dans *Long contexte vs RAG*.

Ces méthodes peuvent coexister : un modèle ajusté peut aussi recevoir des faits récupérés au moment de la réponse.

## Une décision pratique

Testez une question dont la réponse a récemment changé et une question sans réponse dans le corpus. Dans le premier cas, vérifiez que l’assistant cite la bonne révision ; dans le second, qu’il signale le manque de preuves.

## À retenir

- Utilisez le RAG si les réponses nécessitent des documents changeants, privés ou vérifiables ; vérifiez la version de la source récupérée.
- Préférez un prompt préparé pour quelques faits stables ; utilisez l’ajustement pour le comportement, pas pour l’actualité.
- La récupération fournit des preuves, pas la vérité ni le droit d’agir ; si aucun passage approuvé n’étaye une réponse, dites-le au lieu de deviner.
