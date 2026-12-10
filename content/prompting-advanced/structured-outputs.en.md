A JSON parser can accept an object that the next service cannot use. Imagine the support ticket: “My card was charged twice for $48; please refund the extra charge.” If the model invents `priority: "whenever"` or omits a required field, asking more firmly for “valid JSON” does not define a dependable interface. A schema does.

## Treat the schema as an interface

[JSON Schema](https://json-schema.org/overview/what-is-jsonschema) lets you specify required properties, value types, enums, nested objects, and whether extra properties are allowed. A provider’s constrained-output feature can guide generation to that shape, so the model is less likely to emit a missing key or an unknown category. This is stronger than prompt wording, but it is not a guarantee that the values reflect reality or satisfy your business rules.

Provider APIs are similar in purpose, not interchangeable in detail. OpenAI [Structured Outputs](https://platform.openai.com/docs/guides/structured-outputs) can constrain assistant text through the Responses API’s `text.format.type = "json_schema"` with `strict: true`. The guide also calls out refusals, which your application must handle, and notes that the first request with a new schema can take longer. Gemini’s [structured output](https://ai.google.dev/gemini-api/docs/structured-output) also supports schema-constrained responses, with its own supported schema subset and API shape. Anthropic’s [strict tool use](https://docs.anthropic.com/en/docs/agents-and-tools/tool-use/strict-tool-use) constrains tool arguments with `strict: true` and an `input_schema`; that is a contract for tool input, not a way to constrain arbitrary assistant prose. Anthropic also documents [structured outputs](https://docs.anthropic.com/en/docs/build-with-claude/structured-outputs) for constrained response formats. Check the provider’s current feature and schema limits before assuming portability.

For this ticket, the interface might require `category` from `billing | account | bug`, `reported_amounts` as an array of numbers, and `refund_requested` as a boolean. Mark a value nullable when the source may not provide it; do not make the model guess just to fill a required string. In strict schemas, required keys and nullable values are often a better fit than silently omitting unknown data.

## Keep conformance separate from truth

A response such as `{"category":"billing","reported_amounts":[48,48],"refund_requested":true}` may satisfy the schema. It still records what the customer reported, not what the payment processor confirms. Name fields to preserve that distinction (`reported_amounts`, not `settled_amounts`), keep policy decisions in application code, and check authoritative records before issuing a refund. A refusal, timeout, malformed provider response, and valid-but-unsupported business decision also need explicit handling.

## Make the contract small and testable

Use the narrowest shape that downstream code actually needs. Every property and verbose description adds maintenance work; tool definitions and schemas also consume input tokens, as Anthropic’s [tool-use overview](https://docs.anthropic.com/en/docs/agents-and-tools/tool-use/overview) explains. Test representative tickets with missing details, ambiguous wording, and values outside the allowed set. Keep a local parser or validator at the boundary, cap repair attempts, and route unresolved cases to a fallback or human review rather than assuming a schema fixes content errors.

## Key takeaways

- A schema makes the output shape a clearer interface than prompt wording alone.
- Provider guarantees differ; strict tool arguments are not the same as constrained assistant text.
- Schema conformance does not verify claims or authorize actions.
