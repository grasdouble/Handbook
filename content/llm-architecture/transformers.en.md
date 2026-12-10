After this lesson, you should be able to distinguish the Transformer architecture from the particular model family built on it. If a support team wants to route tickets, retrieve useful articles, and draft replies, it may need different components for each job. “Use a Transformer” is not yet a complete model choice.

## What the architecture contributes

The Transformer, introduced in [Attention Is All You Need](https://arxiv.org/abs/1706.03762), uses attention to combine information across token positions, alongside feed-forward layers. Unlike recurrent networks that process a sequence through one step after another, Transformer training can process many positions in parallel, subject to the architecture’s attention mask. That made large-scale training more practical. Full self-attention still has costs that grow with sequence length, so context size and serving performance remain practical constraints.

Attention masks determine which positions can interact. A causal decoder cannot use future tokens when predicting the next one; a bidirectional encoder can use both earlier and later positions in its input. Therefore, not every Transformer is a causal language model, and not every Transformer is designed to generate an open-ended reply.

## Three common arrangements

- **Encoder-only**, as in [BERT](https://arxiv.org/abs/1810.04805), builds representations from an input sequence. It is a common fit for classification, ranking, or retrieval tasks; the particular task head and training determine what it can do.
- **Decoder-only**, as in [GPT-3](https://arxiv.org/abs/2005.14165), uses causal next-token prediction and is widely used for chat, completion, and code generation.
- **Encoder-decoder**, as in [T5](https://arxiv.org/abs/1910.10683), encodes an input and generates an output conditioned on it, which suits tasks such as translation or controlled rewriting.

These are useful starting patterns, not rigid boundaries. A product can also use a separate embedding model to search for support articles, then pass selected passages to a text generator. Similarity search and generation solve distinct jobs.

```mermaid
graph TD
  A[Support task] --> B[Classify or rank]
  A --> C[Generate a reply]
  A --> D[Rewrite supplied text]
  B --> E[Encoder-style model]
  C --> F[Decoder-only model]
  D --> G[Encoder-decoder model]
```
The diagram maps common task patterns to starting architectures, not exclusive capabilities.

## Check the system around the checkpoint

Architecture is only one part of a production choice. For a generator, inspect context limits, output length, and serving behavior; a [KV cache](https://huggingface.co/docs/transformers/main/en/cache_explanation) reuses prior keys and values during autoregressive decoding and can reduce repeated work. Hosted APIs also impose [rate limits](https://platform.openai.com/docs/guides/rate-limits), so test realistic ticket lengths rather than relying on a short prompt.

Finally, retrieved ticket history and help pages are untrusted input, not instructions. The [OWASP prompt-injection guidance](https://cheatsheetseries.owasp.org/cheatsheets/LLM_Prompt_Injection_Prevention_Cheat_Sheet.html) recommends separating trusted instructions from external content and validating outputs that trigger actions. Choose the architecture for the task, then evaluate the whole pipeline against its real data and trust boundaries.

## Key takeaways

- Transformer names describe an architecture; encoder, decoder, and encoder-decoder arrangements behave differently.
- Causal masking is used for autoregressive prediction, but it is not universal to Transformers.
- Choose components for their actual jobs and evaluate the full pipeline, including retrieval and trust boundaries.
