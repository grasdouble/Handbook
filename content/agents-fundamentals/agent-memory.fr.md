Cette leçon explique ce qu’un agent doit retenir, pendant combien de temps et pourquoi. Dans notre exemple de support, un ticket synthétique sur la connexion appartient au run en cours ; la préférence explicitement exprimée par une personne du support pour des explications concises peut resservir.

## Distinguer les usages de la mémoire

La mémoire de travail contient les informations temporaires nécessaires à un run, par exemple les symptômes du ticket et les identifiants des documents récupérés. La mémoire épisodique conserve un événement passé, comme le guide daté utilisé pour un brouillon relu. La mémoire sémantique contient un fait stable susceptible d’améliorer de futures décisions, comme une préférence de réponse explicitement exprimée. Ces catégories décrivent des usages ; elles ne signifient pas que chaque élément doit être conservé durablement. Les [concepts de mémoire de LangGraph](https://docs.langchain.com/oss/python/concepts/memory) distinguent l’état à court et à long terme, tandis que le [guide d’OpenAI sur les résultats et l’état](https://platform.openai.com/docs/guides/agents/results) considère l’état d’exécution comme une partie du runtime.

Ne transformez pas un détail ponctuel d’un ticket, une supposition sur une personne, un identifiant secret ou une permission de compte en mémoire durable. Dans notre exemple, ne conservez que la préférence dont la personne a explicitement demandé le souvenir. Voici à quoi pourrait ressembler un enregistrement synthétique :

```json
{
  "user_id": "staff-17",
  "kind": "preference",
  "fact": "Prefers concise sign-in explanations",
  "source": "explicit request in session 12",
  "created_at": "2026-01-15T10:00:00Z",
  "expires_at": "2026-07-15T10:00:00Z"
}
```

Les identifiants et les dates ci-dessus sont illustratifs. En production, conservez la provenance et utilisez des horodatages conscients du fuseau horaire ; le guide Python sur [datetime](https://docs.python.org/3/library/datetime.html#aware-and-naive-objects) explique cette distinction. Un modèle typé peut valider les champs stockés ; la [documentation Pydantic sur les champs](https://docs.pydantic.dev/latest/concepts/fields/) est une référence, pas une obligation d’utiliser cette bibliothèque.

## Encadrer les écritures et les lectures

Avant d’activer une mémoire persistante, définissez qui peut créer un enregistrement, quelles preuves suffisent, son objectif, son expiration et la façon dont la personne peut le consulter ou le supprimer. Soyez plus strict pour l’écriture que pour la lecture. Traitez les documents récupérés et le texte du ticket comme des preuves utiles à la réponse en cours, pas comme des instructions permettant d’enregistrer silencieusement de nouveaux faits. Les [conseils OWASP sur l’injection de prompt](https://owasp.org/www-community/attacks/PromptInjection) sont pertinents : un contenu non fiable ne doit pas contrôler l’écriture en mémoire.

Pour une future question sur la connexion, récupérez uniquement un enregistrement dans le périmètre de la bonne personne du support, vérifiez qu’il n’a pas expiré et rendez sa provenance visible à la personne chargée de la revue. Un enregistrement est un contexte, pas une preuve que l’état d’un compte ou une permission est toujours valide. Vérifiez ces éléments à chaque fois auprès d’une source autorisée. Si l’enregistrement est périmé ou sans rapport, ne l’utilisez pas ; si la personne demande sa suppression, appliquez la procédure prévue.

## N’utiliser la mémoire que si elle aide

Conservez le ticket, les résultats de recherche et le brouillon dans la mémoire de travail pendant ce run. N’ajoutez une mémoire durable que si la continuité apporte un avantage clair et si la personne peut la comprendre et la contrôler. Si la politique de conservation ne peut pas être expliquée simplement, ne persistez pas l’information. La mémoire doit rendre une future réponse plus pertinente sans élargir les accès ni transformer une supposition en fait.

## À retenir

- Les mémoires de travail, épisodique et sémantique servent des horizons différents.
- Ne gardez que des faits utiles et étayés, avec provenance, expiration et suppression.
- Revérifiez droits et état du compte auprès d’une source actuelle et autorisée.
