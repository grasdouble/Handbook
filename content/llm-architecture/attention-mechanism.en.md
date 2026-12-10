After this lesson, you should be able to explain what attention computes and why it is not the same as external search. Suppose a support ticket contains one crucial detail: reset emails arrive, but the new password is rejected. Attention helps a model combine information across token positions while processing the sequence; it does not guarantee that the model will notice the right fact or verify the proposed remedy.

## Queries, keys, and values

In the Transformer design, learned projections turn token representations into **queries**, **keys**, and **values**. A query represents what a position is looking for; keys provide information used to score other positions; values carry the content that can contribute to the result. The scores are normalized into weights, and those weights combine the values. The [original Transformer paper](https://arxiv.org/abs/1706.03762) introduced this attention mechanism.

```mermaid
graph LR
  T[Token representations] --> Q[Queries]
  T --> K[Keys]
  T --> V[Values]
  Q --> S[Compatibility scores]
  K --> S
  S --> W[Normalized weights]
  W --> O[Weighted value mix]
  V --> O
```
The diagram shows how attention weights combine value vectors for a token representation.

Different attention heads can learn different patterns of interaction. A mask can also restrict which positions are available: an autoregressive decoder uses a causal mask to prevent access to future tokens, while an encoder may allow a position to attend across the input. The mask is an architectural choice, not a property shared by every Transformer attention layer. PyTorch exposes a practical primitive in [`scaled_dot_product_attention`](https://docs.pytorch.org/docs/stable/generated/torch.nn.functional.scaled_dot_product_attention.html).

Attention inside a model is also different from **embedding search**. Attention mixes information among positions in the sequence the model is processing; a retrieval system compares a query representation with indexed documents to find passages to add to that sequence. The two can work together, but attention alone does not search an external help center.

## Length affects computation

In full self-attention, positions compare against other positions in the sequence, so the pairwise work grows quickly as the input gets longer. This contributes to the cost of long contexts. Serving techniques such as [FlashAttention](https://arxiv.org/abs/2205.14135), [grouped-query attention](https://arxiv.org/abs/2305.13245), and a [KV cache](https://huggingface.co/docs/transformers/en/cache_explanation) improve computation or reuse during inference, with different trade-offs; they do not make irrelevant context useful.

## Do not read attention as an explanation

Attention weights describe part of the computation, not a dependable account of why an answer is correct. The [Attention is not Explanation paper](https://arxiv.org/abs/1902.10186) cautions against treating attention as proof of reasoning. For the ticket assistant, keep the key fact visible, retrieve trusted policy when needed, and check a proposed action against the source rather than relying on an imagined “focus” mechanism.

## Key takeaways

- Attention scores relationships among token positions and combines their value vectors.
- Masks depend on architecture; causal attention is not universal to Transformers.
- Internal attention is not external document search or evidence that an answer is correct.
