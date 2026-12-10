After this lesson, you should be able to recognize when a fixed candidate limit is useful and what it cannot control. A support assistant may already produce sensible replies, yet one sampling run occasionally chooses an unlikely continuation. Top-k limits how many next-token candidates remain eligible at each step; it is a hard count, not a way to enforce facts or a response format.

## A fixed ceiling on candidates

The model scores possible next tokens. Top-k retains only the `k` highest-scoring candidates, then the decoding procedure selects among those that remain. The ceiling stays the same number even when the probability distribution changes from one step to the next. With a small `k`, lower-ranked options are unavailable; with a larger `k`, more of the model’s choices remain possible. The [Hugging Face generation documentation](https://huggingface.co/docs/transformers/en/main_classes/text_generation) describes this setting in Transformers.

This is different from top-p, which retains candidates until they reach a chosen cumulative probability mass. Top-k can be useful when a fixed-size shortlist is the behavior you want; top-p adapts the shortlist size to the distribution at each step. Neither is automatically better, and neither supplies missing ticket information.

In common Transformers generation, top-k is a sampling control: if `do_sample` is false, changing it will not have the intended sampling effect. Provider APIs also vary: some expose the setting, some rename it, and some do not allow it for a particular model. Check the [Vertex AI parameter guide](https://cloud.google.com/vertex-ai/generative-ai/docs/learn/prompts/adjust-parameter-values) or the documentation for your exact endpoint before copying a preset.

```python
outputs = model.generate(
    **inputs,
    do_sample=True,  # enable sampling
    top_k=40,        # retain at most 40 next-token candidates
    max_new_tokens=120,
)
```
This Transformers example shows that top-k only has a role when sampling is enabled; it does not prescribe a universal value.

## Test the cap without mistaking it for a guarantee

For the support assistant, first make sure the ticket facts, policy, and reply format are clear. If the main response is sound but its candidate choices include occasional distracting continuations, test one supported top-k value while holding the prompt and other settings fixed. Review several outputs against the same criteria: does each preserve the password-reset facts, and does it avoid promising an unverified fix? If structure or factuality fails, fix the schema or evidence rather than narrowing the token list.

A small `k` does not mean “safe,” and top-k cannot restrict a model to approved actions or words reliably. Use output validation, policy checks, and moderation for those requirements. The [Vertex responsible-AI guidance](https://cloud.google.com/vertex-ai/generative-ai/docs/learn/responsible-ai) discusses safeguards separately from sampling controls.

## Key takeaways

- Top-k limits each next-token candidate set to a fixed number of high-scoring options.
- It is useful only when sampling is active and the model supports the control.
- It does not enforce a schema, validate facts, or make an output safe.
