After this lesson, you should be able to separate the decisions hidden behind a generation “preset.” A support assistant might need to return a two-sentence summary and a proposed next step for each ticket. That requires an output format, enough room to finish, a stopping rule, and—only if relevant—a choice about how the next token is selected. These controls solve different problems.

## Decide what the output must satisfy

Start with the contract. If a downstream system needs fields such as `summary` and `next_step`, use a supported structured-output or schema feature and validate the result. A stop string can end generation when a marker appears; it does not guarantee valid JSON, complete fields, or a correct answer. Keep policy and safety checks separate from decoding settings.

Next set an output-token limit that leaves room for the expected response. A cap limits length and cost, but a cap that is too small can truncate a useful answer. Providers name this field differently—for example, `max_output_tokens` or `max_tokens`—and may count or constrain output differently. Check the API documentation for the exact model and request format.

Only then consider sampling. Temperature changes how concentrated or spread out token selection is overall. Top-p keeps a probability-mass-based candidate set, while top-k caps the candidate set by count. They are complementary ways to shape the available choices, not three names for one “creativity” slider. Most workflows should begin with the provider’s default sampling behavior, then change one supported control only when a repeatable output problem calls for it. The [temperature](https://platform.openai.com/docs/api-reference/parameter-details), [top-p](https://platform.openai.com/docs/api-reference/parameter-details), and [Transformers generation](https://huggingface.co/docs/transformers/main/en/generation_strategies) guides explain these controls in their respective APIs.

## Diagnose the failure before tuning

For the ticket assistant, a cut-off summary points first to the output cap or a stop condition. Invalid structure points to the schema and validator, not a more restrictive sampler. A wrong or unsupported next step points to the source facts, instructions, or application checks. If the answer is valid and grounded but varies more than the use case allows, then test a sampling control.

```mermaid
flowchart TD
  A[Name the failure] --> B{What failed?}
  B -->|Cut off| C[Review output cap and stop rule]
  B -->|Wrong structure| D[Use schema and validation]
  B -->|Unsupported claim| E[Check evidence and instructions]
  B -->|Unwanted variation| F[Test one sampling control]
```
This flow separates format, length, evidence, and sampling problems before a setting is changed.

Parameter names, ranges, defaults, and model support vary across providers; [OpenAI Responses](https://platform.openai.com/docs/api-reference/responses/create), [Anthropic Messages](https://docs.anthropic.com/en/api/messages), and [Google GenerationConfig](https://ai.google.dev/api/generate-content#v1beta.GenerationConfig) document their own interfaces. After switching models, recheck compatibility instead of carrying a preset over by name alone.

## Key takeaways

- Format, length, stopping, and sampling are separate decisions; match each control to its failure mode.
- A stop marker is not a schema validator, and a token cap can truncate an answer.
- Start with documented model defaults, change one supported control, and evaluate the result.
