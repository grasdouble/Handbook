Cette leçon montre comment borner une boucle d’agent afin qu’elle rassemble des preuves sans acquérir une autorité illimitée. Notre assistant de support peut lire des documents datés sur la connexion et un ticket synthétique, puis rédiger une réponse ; une personne traite toute modification importante d’un compte.

## L’autonomie a des limites

L’autonomie signifie que le système peut choisir une étape suivante dans le cadre d’une tâche. Cela ne signifie pas que le modèle peut s’accorder de nouveaux droits ou augmenter son propre budget. Commencez par lister les actions permises, comme lire un document approuvé ou consulter le ticket synthétique. N’exposez aucune opération d’écriture, de suppression, de publication ou d’envoi pour cette tâche. Demander au modèle de « faire attention » dans un prompt n’est pas un mécanisme d’application : l’exécuteur doit refuser toute opération hors de la liste autorisée.

Fixez des limites distinctes pour le nombre d’actions et la durée. Définissez aussi les conditions d’arrêt : les preuves citées répondent à la question, les sources se contredisent, une lecture échoue ou le budget est épuisé. En cas d’ambiguïté ou de limite atteinte, restituez les éléments connus et transmettez le brouillon à une personne du support. Une personne confirme toute modification importante selon la procédure établie. Les [conseils d’OpenAI sur l’intervention humaine](https://openai.github.io/openai-agents-python/human_in_the_loop/) décrivent les approbations et les pauses au niveau des outils.

## Appliquer le budget du run

Conservez le budget dans le code de l’application, hors du contrôle du modèle. Cet exemple Python court et exécutable fournit un contrôle à appeler avant chaque lecture autorisée ; les valeurs sont illustratives, pas des recommandations de performance.

```python
from time import monotonic

class ReadBudget:
    def __init__(self, max_reads: int, seconds: float):
        self.max_reads = max_reads
        self.deadline = monotonic() + seconds
        self.reads = 0

    def before_read(self) -> None:
        if monotonic() >= self.deadline:
            raise TimeoutError("Time budget exhausted")
        if self.reads >= self.max_reads:
            raise RuntimeError("Read budget exhausted")
        self.reads += 1

budget = ReadBudget(max_reads=3, seconds=10)
```

L’appelant exécute `before_read()` avant de lancer une recherche et arrête le run si une limite déclenche une exception. Un exécuteur distinct applique toujours la liste des opérations en lecture seule et les droits de la personne de support ; un compteur ne peut pas autoriser une demande à lui seul. Consignez chaque étape et son résultat pour que l’équipe puisse comprendre pourquoi l’assistant s’est arrêté. La [persistance](https://docs.langchain.com/oss/python/langgraph/persistence) et les [interruptions](https://docs.langchain.com/oss/python/langgraph/interrupts) de LangGraph illustrent les checkpoints et les pauses explicites pour revue ; la politique reste de la responsabilité de l’application.

## Décider quand faire une pause

Mettez en pause si le ticket est ambigu, si des documents pertinents se contredisent ou si l’étape proposée sort du périmètre défini en lecture seule. Arrêtez-vous plutôt que de répéter plusieurs fois la même lecture en échec. Si une personne demande le déverrouillage d’un compte ou une autre modification importante, l’assistant peut résumer les preuves mais doit transmettre la demande à la procédure de support autorisée. Il ne peut pas transformer un run en lecture seule en run avec droits d’écriture.

Petit exercice : imaginez que la recherche ne trouve aucun guide daté correspondant. Le résultat sûr est d’indiquer brièvement que les preuves manquent et de transmettre le ticket — pas de deviner une solution ni de lancer une recherche plus large non autorisée. Le guide d’AutoGen sur la [terminaison](https://microsoft.github.io/autogen/stable/user-guide/agentchat-user-guide/tutorial/termination.html) montre lui aussi que les conditions d’arrêt font partie du runtime.

## À retenir

- Une boucle autonome choisit ses étapes uniquement dans une limite fixe appliquée par l’application.
- Des limites d’actions, de durée et d’arrêt différentes bornent le run.
- L’ambiguïté et les changements importants relèvent d’une personne qui vérifie.
