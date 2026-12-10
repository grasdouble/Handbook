This lesson shows how to bound an agent loop so it can gather evidence without gaining open-ended authority. Our support assistant may read dated sign-in documents and a synthetic ticket, then draft a reply; a person handles any consequential account change.

## Autonomy is a boundary

Autonomy means the system can select a next step within a task. It does not mean the model can grant itself new permissions or extend its own budget. Start by listing permitted actions, such as reading an approved document or retrieving the synthetic ticket. Do not expose write, delete, publish, or send operations for this task. A prompt asking the model to “be careful” is not an enforcement mechanism; the tool executor must reject operations outside its allowlist.

Set independent limits for the number of actions and elapsed time. Also define stop conditions: the cited evidence answers the question, sources disagree, a read fails, or the budget runs out. On ambiguity or a limit, return what is known and route the draft to a support worker. A human confirms consequential changes through the established process. OpenAI's [human-in-the-loop guidance](https://openai.github.io/openai-agents-python/human_in_the_loop/) describes approvals and pauses at the tool boundary.

## Enforce a run budget

Keep the budget in application code, outside the model's control. This small, runnable Python example provides a gate to call before each permitted read; the values are illustrative, not performance recommendations.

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

The caller invokes `before_read()` before dispatching a search and handles a raised limit by stopping the run. A separate executor still enforces the read-only allowlist and the worker's access; a counter alone cannot authorize a request. Record each step and its result so an operator can see why the assistant stopped. LangGraph's [persistence](https://docs.langchain.com/oss/python/langgraph/persistence) and [interrupts](https://docs.langchain.com/oss/python/langgraph/interrupts) illustrate checkpoints and explicit review pauses; the policy remains the application's responsibility.

## Decide when to pause

Pause when a ticket is ambiguous, relevant documents conflict, or a proposed next action falls outside the declared read-only scope. Stop rather than retrying the same failed read repeatedly. If a person requests an account unlock or another consequential change, the assistant may summarize the evidence but must hand it to the authorized support process. It cannot turn a read-only run into a write-enabled one midway through.

For a quick design exercise, imagine the search returns no matching dated guide. The safe result is a short statement that evidence was not found and a handoff—not a guessed fix or a broader unapproved search. AutoGen's [termination guidance](https://microsoft.github.io/autogen/stable/user-guide/agentchat-user-guide/tutorial/termination.html) is another reference for treating stop conditions as part of the runtime.

## Key takeaways

- An autonomous loop selects steps only within a fixed, application-enforced boundary.
- Separate action, time, and stop limits keep a run bounded.
- Ambiguity and consequential changes belong with a human reviewer.
