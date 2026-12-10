
Use multiple agents only when parallel work or distinct specialist roles justify the extra handoffs. This lesson applies that test to a support assistant that searches dated sign-in documents and returns a draft for staff review.

## Justify each additional agent

A single agent or deterministic workflow is usually simpler for one document lookup. Multiple agents can help when separate read-only searches cover independent document collections, or when a distinct reviewer checks whether a proposed answer is actually supported. Parallel work is worthwhile only if the tasks are independent and the result can be combined reliably. It also adds latency, failure points, and coordination cost. [AutoGen](https://microsoft.github.io/autogen/stable/) and [LangGraph](https://docs.langchain.com/oss/python/langgraph/overview) provide orchestration patterns; using a framework is not a reason by itself to split work.

```mermaid
flowchart TD
  A["Coordinator validates task"] --> B["Docs agent searches collection A"]
  A --> C["Docs agent searches collection B"]
  B --> D["Reviewer checks cited evidence"]
  C --> D
  D --> E["Return draft for staff review"]
```
This example has two bounded read-only searches and one evidence review; it does not change an account or send a reply.

## Keep coordination distinct from judgment

The coordinator validates a typed plan, assigns only known roles, and combines results. It should not invent missing specialists or quietly redirect a task to a different role. A document-search agent returns passages with source and revision date; a reviewer returns supported, unsupported, or needs-review with reasons. Keep handoffs small and explicit so each role receives only what it needs. If an assigned search fails or no matching document exists, report that state instead of manufacturing an answer.

Treat every agent result as a proposal to validate, not as trusted truth. A reviewer can compare citations with the retrieved passages, but a second model is not independent proof. Before a reply is shown, the application should verify the source references and send uncertainty to staff. Any consequential account change remains outside these agents and requires confirmation by an authorized human in the normal product flow.

## Make handoffs observable

Attach one trace identifier to the task and record each role, input reference, output status, duration, and failure. [OpenTelemetry traces](https://opentelemetry.io/docs/concepts/signals/traces/) help correlate work across process boundaries; use established conventions where available rather than inventing measurements. Avoid logging full ticket text or sensitive content when identifiers and document references suffice. For an exercise, remove one search role from the allowed-role map: a checkable coordinator must report an unknown role and stop, not improvise a replacement.

Choose multiple agents when parallelism or a genuine specialist boundary pays for the handoffs. Otherwise keep one bounded workflow: fewer components are easier to inspect and maintain.

## Key takeaways

- Add agents for independent parallel work or a real specialist boundary.
- Keep role contracts, handoffs, and unknown-role failures explicit.
- Trace the run, validate evidence, and leave consequential decisions to staff.
