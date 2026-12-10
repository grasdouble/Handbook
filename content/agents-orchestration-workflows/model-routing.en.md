
Model routing chooses which model handles a task; it does not decide the workflow or grant an agent new authority. This lesson routes a synthetic sign-in ticket through a documented, reviewable support process.

## Route by task, not by guess

First identify the task with application rules or a validated label: short classification, structured extraction, or evidence-based drafting. Then map that task to a model alias selected for its tested quality, latency, and cost needs. The [OpenAI models guide](https://platform.openai.com/docs/models) describes model differences, but there is no universally best choice. Keep the route policy outside the prompt so the model cannot choose its own permissions or quietly send work to a larger model.

## Write the policy before traffic arrives

For example, use a lower-cost model for assigning a ticket to a known sign-in category, and a more capable model for drafting from several dated documents only if evaluations show the smaller option is insufficient. These are policy examples, not claims about measured performance. Specify each route’s task, primary alias, allowed fallback, quality checks, latency objective, and spending limit. Do not copy illustrative numbers from a tutorial as production facts; measure against representative, approved examples.

```mermaid
flowchart TD
  A["Receive synthetic ticket"] --> B["Choose task class"]
  B -->|Classification| C["Select classification alias"]
  B -->|Grounded draft| D["Select drafting alias"]
  C --> E["Validate output"]
  D --> E
  E -->|Valid| F["Return draft for staff review"]
  E -->|Invalid| G["Stop or use approved fallback"]
```
The application selects a route before the call and validates the result before review.

## Make fallback a visible policy

A fallback is a bounded response to a defined condition, such as an unavailable primary model; it is not permission to bypass output validation. State which aliases may be used, which errors allow fallback, and how the user-facing workflow behaves if all options fail. A quality failure should normally stop for review rather than silently escalating to a model with broader capability. LiteLLM’s [reliability guide](https://docs.litellm.ai/docs/proxy/reliability) documents ordered fallbacks, while its [load balancing guide](https://docs.litellm.ai/docs/proxy/load_balancing) covers deployment routing. The transport executes policy; application owners decide it.

## Evaluate routes over time

Build a small, approved evaluation set of synthetic tickets and dated documents. Check category accuracy, whether cited claims are present in sources, and the behavior of invalid or missing evidence. The [OpenAI evals guide](https://developers.openai.com/api/docs/guides/evals) explains why evaluation matters when models change. Compare routes using the same tasks and record actual results before adjusting aliases or budgets. A fallback rate, quality score, or cost ceiling is useful only when measured with a defined denominator and interval; never report an estimate as an observation.

Decision checkpoint: if a ticket requires only category assignment, the selected route should be the classification route; if it needs a sourced draft, use the drafting policy and retain human review. Route choice never authorizes a reply to be sent or an account to be changed.

## Key takeaways

- Choose a model from a task policy, not from model-generated preference.
- Set explicit fallback conditions and validate every result.
- Evaluate with representative data and label measurements honestly.
