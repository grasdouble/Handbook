After this lesson, you should be able to trace how a text-generating LLM turns an input into a reply. Imagine a support assistant drafting a response to a ticket about a rejected password reset. The model does not write a complete answer in one hidden step: an autoregressive model repeatedly predicts and appends the next token until generation stops.

## From input text to next-token scores

A tokenizer converts the request into token IDs that the model can process. A text-generation model uses those representations and the available context to compute scores for possible next tokens. The [Hugging Face tokenizer overview](https://huggingface.co/docs/transformers/tokenizer_summary) describes the text-to-token stage; the [GPT-2 documentation](https://huggingface.co/docs/transformers/model_doc/gpt2) is one concrete example of a causal language model.

In a **causal** model, a mask prevents each position from using future tokens. At generation time, the model uses the prompt and tokens already produced to estimate what could come next. A decoding rule either chooses the highest-scoring candidate or samples among eligible candidates. The selection behavior depends on settings such as temperature or a candidate filter; these controls change selection, not the information the model knows. The original [Transformer paper](https://arxiv.org/abs/1706.03762) describes causal masking as one part of its decoder design. Other Transformer arrangements can use different attention masks, so “Transformer” does not always mean “causal.”

```mermaid
flowchart TD
  A[Request text] --> B[Tokenizer makes token IDs]
  B --> C[Model reads available context]
  C --> D[Scores next-token candidates]
  D --> E[Decoding selects a token]
  E --> F[Append token to sequence]
  F --> G{Stop condition reached?}
  G -->|No| C
  G -->|Yes| H[Return generated text]
```
The flow shows the repeated next-token loop used by autoregressive generation.

## The loop ends, but that does not verify the answer

Generation can stop at an end token, a configured stop sequence, or an output limit. A limit can cut off a sentence or structured result, so the caller should distinguish a completed response from a truncated one. During streaming, partial text may appear before the model has finished; do not treat that partial output as a final answer.

For the support ticket, the model might produce a polished draft that invents a fix or overlooks the fact that reset emails already arrive. It is optimizing for a plausible continuation, not independently checking account state or support policy. Keep relevant sources in the context, require a clear response format when needed, and validate claims or actions against trusted data. The [OpenAI guide to language-model hallucinations](https://openai.com/index/why-language-models-hallucinate/) explains why fluent completion and factual reliability are different goals.

## Key takeaways

- A causal language model predicts a next token, appends it, and repeats until a stop condition.
- Decoding settings affect token selection; they do not supply missing evidence.
- A completed or fluent answer still needs validation when its claims matter.
