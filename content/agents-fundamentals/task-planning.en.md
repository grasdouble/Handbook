This lesson uses planning to turn a broad support request into a small, checkable sequence. The assistant may inspect dated sign-in documents and a synthetic ticket, then draft a cited reply; the plan never grants permission to change an account.

## Make the goal executable

Planning means decomposing an objective into subtasks with dependencies and completion criteria before execution. It is not a paragraph promising to “solve sign-in.” For the support example, a plan could gather the ticket's stated symptom, find the relevant dated guide, compare the two, and draft a reply that cites its source. Each task should say what evidence it needs, what result marks completion, and which read-only tool it may use.

Represent dependent work as a directed graph: a task can start only after its prerequisites finish. Validate that IDs are unique, dependencies exist, the graph has no cycles, every task has a completion condition, and the total budget stays within the application-set limit. A plan is an admission check, not authorization: the executor still checks the tool allowlist and the support worker's access for each read. The [ReAct paper](https://arxiv.org/abs/2210.03629) grounds reasoning and acting in an objective, and the [OpenAI Agents guide](https://platform.openai.com/docs/guides/agents) documents runtime primitives.

## Execute one bounded step at a time

The orchestrator selects a ready subtask, runs only its permitted read, and records the result against that task. It then checks the completion condition before moving on. If the guide is missing or the ticket is ambiguous, pause and revise the plan or hand off; do not let an unfinished step silently count as done. Keep compact evidence and document IDs rather than copying an unbounded transcript into every later step. [LangGraph](https://langchain-ai.github.io/langgraph/) is a reference for representing nodes, edges, and checkpoints.

```mermaid
flowchart TD
    A["Receive support question"] --> B["Decompose into subtasks"]
    B --> C["Build dependency graph"]
    C --> D["Validate scope and budgets"]
    D --> E["Run a permitted read"]
    E --> F{"Completion evidence present?"}
    F -->|yes| G{"More ready tasks?"}
    G -->|yes| E
    G -->|no| H{"Cited draft supported?"}
    H -->|yes| I["Return draft for human review"]
    H -->|no| J["Pause for human review"]
    F -->|no| J
    J --> K{"Replanning requested?"}
    K -->|yes| B
    K -->|no| L["Stop and hand off"]
```
This flow shows planning, bounded reads, evidence checks, and review before any consequential change.

## Check the plan with a concrete result

Before the first tool call, ask a reviewer to verify that every step advances the stated objective, has a testable completion condition, and needs no broader access than the assistant has. A useful exercise is to remove the document-search step: the remaining plan cannot support a cited reply, so its completion check should fail and the draft should not be presented as evidence-based.

Replan only when evidence changes the task, such as a missing prerequisite or conflicting dated guidance. If the objective repeatedly expands, narrow it or split it into smaller tasks. The model may suggest a plan, but the application validates it, owns the budgets, and decides whether execution may continue.

## Key takeaways

- A plan is a validated graph of tasks, dependencies, and completion conditions.
- Execute only ready subtasks with the existing read-only permissions and budgets.
- Missing evidence means pause or hand off, not a fabricated completion.
