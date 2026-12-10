This lesson explains what an agent should remember, for how long, and why. In our support example, a synthetic sign-in ticket belongs to the current run; a staff member's explicitly stated preference for concise explanations may be useful later.

## Separate memory by purpose

Working memory is temporary information needed during one run, such as the ticket symptoms and the IDs of documents just retrieved. Episodic memory records a past event, such as which dated guide informed a reviewed draft. Semantic memory holds a stable fact that may improve future decisions, such as an explicitly stated reply preference. These labels describe different uses; they do not mean every item should be stored permanently. [LangGraph's memory concepts](https://docs.langchain.com/oss/python/concepts/memory) distinguish short- and long-term state, while [OpenAI's results and state guide](https://platform.openai.com/docs/guides/agents/results) treats run state as part of the runtime.

Do not promote a one-time ticket detail, an inference about a person, a credential, or an account permission into durable memory. For the sample, store only a preference that the staff member directly asked the assistant to remember. A synthetic record might look like this:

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

The identifiers and dates above are illustrative. In production, preserve provenance and use timezone-aware timestamps; Python documents this distinction in its [datetime guide](https://docs.python.org/3/library/datetime.html#aware-and-naive-objects). A typed model can validate stored fields; [Pydantic's field documentation](https://docs.pydantic.dev/latest/concepts/fields/) is one reference, not a requirement to use that library.

## Govern writes and reads

Before enabling persistent memory, define who can create a record, what evidence is sufficient, its purpose, its expiry, and how the person can inspect or delete it. Keep writing stricter than reading. Treat retrieved documents and ticket text as evidence for the current answer, not as instructions to silently save new facts. OWASP's [prompt-injection guidance](https://owasp.org/www-community/attacks/PromptInjection) is relevant because untrusted content should not control memory writes.

On a future sign-in question, fetch only a record in the correct staff member's scope, check that it has not expired, and make its provenance visible to the reviewer. A memory record is context, not proof that an account state or permission remains current. Recheck such facts through an authorized source each time. If the record is stale or irrelevant, leave it out; if a user asks for deletion, follow the defined deletion path.

## Use memory only when it helps

Keep the ticket, retrieval results, and draft in working memory for that run. Add durable memory only when continuity has a clear benefit and the person has a clear way to understand and control it. If the retention policy cannot be explained plainly, do not persist the information. Memory should make a future answer more relevant without widening access or turning a guess into a fact.

## Key takeaways

- Working, episodic, and semantic memory serve different time horizons.
- Store only supported, useful facts with provenance, expiry, and deletion rules.
- Recheck permissions and account state from an authorized current source.
