Une recherche attribue un score élevé à « modifier le numéro professionnel » alors que la personne demande comment se connecter après avoir changé de téléphone. Les deux parlent de téléphone, mais le résultat répond-il vraiment à la question ? Cette leçon porte sur l’interprétation du score et le jugement de pertinence, pas sur la fabrication des embeddings.

## Lire le score comme un signal de classement

Pour comprendre comment les embeddings représentent un contenu et permettent la recherche sémantique, consultez la leçon publique [Embeddings](/llm-fundamentals/embeddings/). Un score est un signal produit par une configuration de recherche donnée ; ce n’est ni une probabilité que le passage soit correct ni une mesure universelle de sa pertinence. Certains systèmes affichent une similarité, où une valeur élevée indique une plus grande proximité ; d’autres affichent une distance, où une valeur basse est préférable. Vérifiez la convention avant d’interpréter le nombre.

Le modèle, la métrique, l’index et la collection de candidats influencent tous l’échelle. Un seuil utile pour une configuration peut échouer dans une autre : ne comparez pas les scores entre systèmes et ne traitez pas un seuil universel comme une règle de pertinence. Même dans un système donné, un score élevé indique quoi examiner en premier, pas si le passage fait autorité ou répond au besoin.

## Évaluer l’intention, pas seulement les mots

Une paraphrase peut être pertinente même si elle emploie d’autres mots : « J’ai perdu l’accès après avoir changé de téléphone » peut trouver réponse dans un guide actuel intitulé « Récupérer l’accès après un remplacement de téléphone ». En revanche, une page sur la modification du numéro professionnel partage un mot sans traiter de récupération de compte. Évaluez si le passage répond à la même intention, pas le nombre de termes communs avec la requête.

Les références exactes et la négation révèlent d’autres faux rapprochements. Si une personne demande le code de politique `AUTH-17`, un passage général sur la récupération de compte ne suffit pas malgré un score élevé : vérifiez le code littéral et la version dans la source. De même, « garder l’ancien téléphone actif » ne signifie pas « désactiver l’ancien téléphone », même si les formulations sont proches. Vérifiez les conditions et la négation avant de juger un candidat pertinent.

## Examiner le passage avant de lui faire confiance

Constituez un petit ensemble de questions de support réalistes : paraphrases, identifiants exacts, formulations avec condition ou négation. Pour chacune, décidez à l’avance quelle source datée devrait répondre et quel faux rapprochement ne le devrait pas. Classez les passages renvoyés comme pertinents, partiels ou hors sujet, puis lisez leur texte et leurs détails de source. Vous verrez ainsi si le classement fait remonter des preuves utiles à la tâche ; le score ne remplace pas ce jugement.

## À retenir

- Un score classe les candidats dans une configuration donnée ; ce n’est ni une probabilité ni un seuil universel.
- Vérifiez que le passage correspond à l’intention, y compris les codes exacts, conditions et négations.
- Lisez la source et vérifiez sa version : un score élevé ne prouve ni la pertinence ni l’exactitude.
