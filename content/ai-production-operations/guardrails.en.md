A support assistant drafts sign-in ticket summaries, but some requests should stop before a draft is shown. A **guardrail** is a check paired with a defined response when the check fails. This lesson shows how to place checks before the model, around tool use, and before display so each can prevent a different failure.

## Decide where each check belongs

```mermaid
flowchart TD
  Input["Check input"] --> Model["Request draft"]
  Model --> Tool{"Read requested?"}
  Tool -->|Yes| Gate["Authorize and validate lookup"]
  Gate -->|Allowed| Model
  Gate -->|Denied| Review["Stop or hand off"]
  Tool -->|No| Output["Check draft"]
  Output -->|Pass| Display["Show draft"]
  Output -->|Fail| Review
  Input -->|Invalid| Review
```

The application, not the model, decides whether to run a lookup or show a draft.

Before the model, check the request shape and size, strip fields the task does not use, and reject unsupported attachments. At the tool boundary, allow only approved read-only lookups, validate arguments, and check access to the exact record. After the model, validate field types and check that any source references identify excerpts that were actually retrieved and authorized. A valid reference does not prove its cited excerpt supports the claim.

Set a limit on lookups and a deadline for the whole request. Even authorized reads can keep a draft waiting; when the limit is reached, hand off instead of asking the model to continue.

## Give each failure a safe outcome

An invalid request can return a message asking for a supported input. An unauthorized lookup must not run. A draft with unverifiable sources can be withheld while the employee continues using the ordinary support interface. A format error may justify a bounded retry, but retrying is not a way to grant permission. Decide what the employee sees when a check is unavailable as well as when it returns a clear rejection.

Use deterministic controls for clear constraints, such as fields, size, and access. A classifier may help flag a policy concern, but it can both miss unsafe content and block legitimate requests. It does not replace a permission check or human judgment on ambiguous cases. [NeMo Guardrails](https://docs.nvidia.com/nemo/guardrails/latest/index.html) is one option for organizing controls; the policy and the failure behavior are still yours to define.

## Check the rejected path

Feed a validly structured draft into your output check containing a source ID that was not returned for this ticket. The expected result is no draft on screen and a recorded reason such as `unknown_source`, without copying the draft into logs. Then try an authorized source ID with an unsupported claim: passing the ID check alone must not be labeled factual verification. Track both missed failures and unnecessary blocks during review.

## Key takeaways

- Place each guardrail where the application can still prevent the failure.
- Define the fallback for rejection or unavailability before enabling the feature.
- Test rejected cases as well as valid ones, and keep format, permissions, and factual support distinct.
