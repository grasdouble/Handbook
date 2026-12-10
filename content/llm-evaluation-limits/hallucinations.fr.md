Un assistant de support peut inventer un numéro de commande, citer une règle inexistante ou présenter une explication probable comme un fait établi. Le mot **hallucination** désigne couramment une réponse fausse ou non étayée, présentée comme une réponse, comme dans le [guide hallucinations d’OpenAI](https://cookbook.openai.com/articles/hallucinations). Le terme peut sembler mystérieux ; en pratique, il s’agit d’un problème de fiabilité prévisible. Une formulation fluide et un ton assuré ne constituent pas des preuves.

## Un texte plausible n’est pas un savoir vérifié

Un modèle de langage est entraîné à prédire les prochains **tokens**, de petites unités de texte comme des mots ou des signes de ponctuation. Le [papier GPT-3](https://arxiv.org/abs/2005.14165) décrit cet objectif. Il n’intègre pas de vérificateur de faits et ne garantit pas que le modèle reconnaîtra les informations manquantes. Si un ticket indique que le client a renvoyé un casque sans préciser le statut du remboursement, le modèle peut tout de même affirmer que le remboursement a été effectué. Cette affirmation peut être fausse ; même si elle se révélait exacte, le ticket ne l’étayait pas.

Les prompts vagues, le manque de contexte, les détails spécialisés et les informations qui évoluent favorisent les compléments non étayés. Le modèle peut aussi mal interpréter les preuves fournies. C’est pourquoi lui demander d’« être exact » ou de « bien réfléchir » ne remplace pas la vérification.

## Rapprocher les affirmations des preuves

Fournissez à l’assistant une source faisant autorité lorsque la réponse dépend des données actuelles d’un compte ou d’une politique. La génération augmentée par récupération, ou RAG, retrouve des documents pertinents à utiliser par le modèle ; le [papier sur le RAG](https://arxiv.org/abs/2005.11401) décrit cette méthode. Des outils externes peuvent interroger un système de référence, comme l’explique la [documentation tool use d’Anthropic](https://docs.anthropic.com/en/docs/agents-and-tools/tool-use/overview). Ni la récupération ni un appel d’outil ne garantissent l’exactitude : le passage peut être hors sujet, périmé ou mal interprété, et l’outil peut renvoyer des données incomplètes.

Demandez au système de distinguer les faits des suppositions et de signaler quand la source ne répond pas à la question. Vérifiez ensuite les affirmations importantes dans le passage cité ou le système de référence ; une citation indique où contrôler, elle ne prouve rien à elle seule. Pour le ticket ci-dessus, « Le client indique avoir renvoyé le casque ; le statut du remboursement n’est pas précisé » respecte les preuves. Si une recherche de retours distincte est disponible, consultez ce registre avant de signaler un remboursement.

## Évaluer tout le workflow

Testez des cas représentatifs avec des informations manquantes, contradictoires, périmées et à jour. Évaluez si les affirmations importantes sont étayées, si l’assistant s’abstient en l’absence de preuves et s’il consulte la bonne source. Le [guide evals d’OpenAI](https://platform.openai.com/docs/guides/evals) recommande d’évaluer des tâches représentatives au lieu de s’appuyer sur quelques démonstrations réussies. Classez les échecs par cause : la recherche peut échouer même si la génération est prudente, et la génération peut inventer des détails malgré un contexte pertinent.

Pour vous exercer, choisissez une réponse et classez chaque affirmation factuelle comme étayée, contredite ou non résolue à partir de ses sources. Le critère de réussite : les affirmations non résolues restent nuancées ou sont vérifiées ailleurs avant toute action. Si une erreur peut affecter l’accès, l’argent, la sécurité ou un engagement client, exigez une vérification plutôt que de vous fier à l’assurance du modèle.

## À retenir

- Une réponse plausible peut être fausse ou non étayée ; l’assurance ne prouve pas sa véracité.
- La récupération et les outils apportent des preuves, mais leurs résultats restent à vérifier.
- Testez les informations manquantes ou contradictoires et exigez une vérification quand l’enjeu est important.
