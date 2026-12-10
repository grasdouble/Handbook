
Use an LLM workflow when the route through a support task is mostly known, even if it includes explicit decisions. This lesson distinguishes a coded workflow from an agent that chooses its next step dynamically.

## Keep the control path explicit

For a synthetic sign-in ticket, staff can define a predictable path: classify the issue, retrieve dated product documentation, draft a cited answer, check it, then return it for review. Code owns the order and bounded branches; a model supplies a result for a step but does not silently redesign the process. Anthropic’s [effective agents article](https://www.anthropic.com/engineering/building-effective-agents) describes this useful distinction: workflows follow predefined paths, while agents dynamically select actions.

```mermaid
flowchart TD
  A["Read synthetic ticket"] --> B["Classify issue"]
  B --> C{"Enough information?"}
  C -->|No| D["Request staff review"]
  C -->|Yes| E["Retrieve dated documents"]
  E --> F["Draft and check cited reply"]
  F --> G["Return draft to staff"]
```
This flow has a fixed order and an explicit review branch; it never updates an account or sends a message.

## Specify steps and branches

Give each step a stable input and output contract. A classifier can return a category from an allowed list; retrieval can return a bounded set of passages with document dates; the checker can return supported, unsupported, or needs-review. Validate those outputs before taking a branch. OpenAI’s [structured outputs guide](https://developers.openai.com/api/docs/guides/structured-outputs) and [function calling guide](https://developers.openai.com/api/docs/guides/function-calling) cover ways to define structured results and application-controlled operations. The application—not generated prose—decides which branch to run.

Plan normal failures as ordinary workflow states. Missing documentation should lead to review, a malformed result to a validation error, and a provider limit to a visible retry or queued state under an explicit policy. The [rate limits guide](https://developers.openai.com/api/docs/guides/rate-limits) is useful context for treating limits as expected behavior. Persisting a checkpoint can help resume a long process, but do not add persistence or retries where a simple function is enough.

## Choose workflow or agent

Use a workflow when you can list the allowed steps and decisions before execution. Consider an agent only when observations during the run genuinely determine which permitted step comes next, and bound its tools, turns, and stop conditions. A workflow may contain an agentic step, but that does not make the entire control path unpredictable. Keep consequential account changes outside the model’s authority: show a proposed change and require an authorized person to confirm it through the normal application.

Decision checkpoint: if the ticket lacks a product or symptom, the expected result is the review branch—not another model call that guesses. That answer is easy to check against the workflow definition.

## Key takeaways

- Workflows keep sequence and branching in application code.
- Validate model outputs before using them to choose a branch.
- Reserve agent autonomy for genuinely dynamic, bounded decisions.
