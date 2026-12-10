A support ticket says the customer saw two $48 card charges and wants a refund. A model can return valid JSON, and the next service can still make a bad decision. Reliable validation has three separate gates: syntax, schema, and business meaning.

## Check the data in three stages

First, parse the JSON. If the response starts with “Here is the result,” `JSON.parse()` should fail rather than guess where the object begins. Handle that as a format error. Second, validate the parsed value against a schema: required keys, types, enums, lengths, and unexpected properties. [Zod](https://zod.dev/basics) in TypeScript and [Pydantic](https://docs.pydantic.dev/latest/concepts/models/) in Python can report which field failed. Provider features such as [Structured Outputs](https://platform.openai.com/docs/guides/structured-outputs) help constrain output shape, but keep a local check at the application boundary.

Third, check business rules against trusted data. A schema can accept `refund_requested: true` and two reported amounts of 48. It cannot establish that the processor settled two charges, that they belong to the same order, or that policy permits an automatic refund. Fetch the relevant payment records and apply deterministic rules in your service. If records disagree with the ticket or the policy is ambiguous, route the case for review; do not ask the model to decide whether it may bypass your controls.

A small schema can make the second gate explicit:

```ts
const TicketClaim = z.object({
  category: z.enum(['billing', 'account', 'bug']),
  reportedAmounts: z.array(z.number().positive()),
  refundRequested: z.boolean(),
});

const result = TicketClaim.safeParse(payload);
if (!result.success) return { status: 'invalid_schema' };

// Compare result.data with payment records and policy in application code.
```

The object is a claim extracted from a message, not a payment authorization. Use names such as `reportedAmounts` so later code does not confuse customer statements with confirmed ledger values.

## Decide what happens on failure

Validation is also control flow. A syntax or schema error may justify one bounded retry with a specific correction, provided the operation is safe to repeat. A business-rule failure usually needs trusted data, a fallback, or a person—not another request asking the same model to try harder. After the retry budget, stop and return a clear error or escalate. Never quietly coerce an unknown enum into a nearby category or let an invalid payload proceed.

Choose the check to match the question. Regex can check a narrow identifier; ordinary code is best for deterministic limits and cross-field rules; a human should review high-impact ambiguity. An LLM-based quality judge can help assess fuzzy properties such as tone, but it is not proof of factual accuracy or policy compliance. Log enough to diagnose failures while scrubbing personal data and secrets, and test with missing, ambiguous, and conflicting ticket details.

## Key takeaways

- Parsing checks syntax; a schema checks shape; business validation checks rules and authoritative facts.
- Keep model-extracted claims distinct from confirmed records and authorization decisions.
- Define bounded retries and a fallback before invalid output reaches an action.
