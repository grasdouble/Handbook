A support ticket says: “I placed one order yesterday. My card was charged twice for $48. I have no receipt for the second charge. Please refund it today.” A model can return something that looks like data without being safe to use. The key is to separate three questions: can you parse it, does it match the expected shape, and is it valid for your business?

## Start with syntax

JSON mode is useful when the immediate need is machine-readable syntax. For example, OpenAI’s [JSON mode](https://platform.openai.com/docs/guides/text-generation#json-mode) asks the model to produce a JSON object; in the Responses API its format is `text.format: { type: 'json_object' }`. A normal instruction such as “return JSON only” can help too, but neither approach defines your required fields. JSON mode guarantees valid JSON, not that the object contains the right keys or values.

This object is valid JSON:

```json
{"category":"billing","priority":"whenever","refund":true}
```

It may still be unusable: `priority` could be outside your allowed vocabulary, `refund` may not be a field your application expects, and the customer’s claim does not prove that two payments settled. A successful `JSON.parse()` answers only the first question. Treat the parsed value as untrusted input; parsing does not turn it into a trusted decision.

## Add a schema when shape matters

If code branches on a field, describe the contract instead of adding more “please follow the format” wording. A JSON Schema can require `category` and `priority`, constrain them to known values, and reject unexpected properties. Provider features such as OpenAI [Structured Outputs](https://platform.openai.com/docs/guides/structured-outputs), Anthropic [structured outputs](https://docs.anthropic.com/en/docs/build-with-claude/structured-outputs), and Gemini [structured output](https://ai.google.dev/gemini-api/docs/structured-output) can constrain generation to a supported schema. They reduce shape errors; they do not prove that the model extracted the ticket correctly.

Use a local validator as well when the result crosses an application boundary. Libraries such as [Zod](https://zod.dev/basics), [Pydantic](https://docs.pydantic.dev/latest/concepts/models/), or a JSON Schema validator can check the received value and give your code a clear failure path. This is especially useful when changing providers, replaying saved responses, or testing a prompt without a schema-capable API.

## Check meaning in the system that owns it

A schema can say that `refund_requested` is a boolean. It cannot confirm that a refund is allowed or that the payment processor recorded two settled charges. For this ticket, the model may classify the request as billing and extract the two reported $48 amounts. Your application should compare the claim with payment records before initiating a refund, then send uncertain or conflicting cases to a person.

Choose the lightest format that meets the boundary: JSON mode for a low-risk extraction that your code will validate; schema-constrained output when downstream code depends on a stable shape; deterministic business rules and trusted records for authorization. Keep retries bounded, and do not treat a schema-valid answer as evidence that its claims are true.

## Key takeaways

- Valid JSON is syntax, not a guarantee of required fields or allowed values.
- Schema conformance checks shape; business validation checks rules and trusted facts.
- Verify consequential claims against the system of record before taking action.
