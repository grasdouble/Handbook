
An agentic workflow is useful when observations during a run determine which permitted step comes next. This lesson keeps that flexibility inside a controlled support-document lookup, rather than turning a familiar task into an open-ended agent loop.

## Make only the uncertain step dynamic

Begin with a synthetic sign-in ticket and dated product documents. The application can fix the outer path—accept the ticket, give the agent a read-only search tool, inspect its result, then return a draft to staff—while the agent chooses which allowed document query to try. If a known sequence is enough, use a deterministic workflow instead. [LangGraph](https://docs.langchain.com/oss/python/langgraph/overview) is one example of a framework for stateful orchestration; the framework does not itself make an unsafe policy safe.

```mermaid
flowchart TD
  A["Provide synthetic ticket"] --> B["Agent searches dated docs"]
  B --> C{"Evidence sufficient?"}
  C -->|No and within limit| B
  C -->|No or limit reached| D["Return for staff review"]
  C -->|Yes| E["Draft cited reply"]
  E --> F["Staff reviews draft"]
```
The loop is bounded by an application limit, the search is read-only, and a person reviews the draft.

## Bound tools, turns, and authority

Give the agent only the document-search operation it needs, not a general-purpose computer or account control. Define which document collection it can read, what query inputs are accepted, and how many searches it may make. Treat ticket text and retrieved passages as untrusted data; they can provide evidence but cannot change the tool permissions or override the workflow’s rules. Validate citations against the retrieved passages before showing a draft.

Keep stop conditions in application logic: sufficient evidence, a repeated query, a tool error, or the turn limit should lead to a defined result. OpenAI’s [Agents SDK documentation](https://openai.github.io/openai-agents-python/) and [human-in-the-loop guide](https://openai.github.io/openai-agents-python/human_in_the_loop/) describe agent runs and approval pauses. Use a human gate for consequential account changes, and require an explicit confirmation before any such change is carried out by the normal product interface. This lesson’s example only reads and drafts.

## Operate the workflow as a system

Record the task identifier, selected documents, tool calls, outcome, and reason for stopping, while handling personal data according to your organization’s policy. A timeout is not proof that the agent failed safely; do not replay a consequential operation automatically. For this read-only exercise, a retry can repeat a search within its limit, then hand off. Decision checkpoint: give the agent a ticket whose answer is absent from the document set. The correct result is staff review with no invented answer.

Use agentic control only where the next read-only step depends on what the agent observes. Keep outer sequence, budgets, validation, and human approval deterministic so the system remains inspectable.

## Key takeaways

- Let observations choose among permitted steps, not expand permissions.
- Bound tool access, turns, and stop conditions in application logic.
- Send weak evidence and consequential decisions to a person.
