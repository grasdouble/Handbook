A support assistant can invent an order number, cite a policy that does not exist, or state a likely explanation as a confirmed fact. A **hallucination** is commonly used for output that is false or unsupported but presented as an answer, as in OpenAI’s [hallucinations guide](https://cookbook.openai.com/articles/hallucinations). The word can sound mysterious; in practice, it is a predictable reliability failure. Fluent wording and confident tone are not evidence.

## Plausible text is not verified knowledge

A language model is trained to predict likely next **tokens**, small text units such as words or punctuation. The [GPT-3 paper](https://arxiv.org/abs/2005.14165) describes this objective. It does not install a fact-checker or guarantee that the model will know when information is missing. Given a ticket reporting that a customer mailed back a headset but saying nothing about the refund, the model can still state that the refund was issued. That claim may be wrong; even if it happens to be true, the ticket did not support it.

Vague prompts, missing context, specialized details, and changing facts all make unsupported completion more tempting. A model may also misread evidence it was given. This is why a request to “be accurate” or “think carefully” cannot replace verification.

## Bring claims closer to evidence

Give the assistant an authoritative source when the answer depends on current account or policy data. Retrieval-augmented generation (RAG) retrieves relevant documents for the model to use; the [RAG paper](https://arxiv.org/abs/2005.11401) explains the approach. External tools can query a system of record, as described in Anthropic’s [tool-use documentation](https://docs.anthropic.com/en/docs/agents-and-tools/tool-use/overview). Neither retrieval nor a tool call guarantees correctness: the retrieved passage may be irrelevant, stale, or misread, and the tool may return incomplete data.

Ask the system to distinguish facts from assumptions and to say when a source does not answer the question. Then verify important claims against the cited passage or system record; a citation is a pointer to check, not proof by itself. For the ticket above, “The customer says they mailed back the headset; the refund status is not stated” is evidence-aligned. If a separate returns lookup is available, check that record before reporting a refund.

## Evaluate the whole workflow

Test representative cases with missing, conflicting, stale, and present-day facts. Score whether important claims are supported, whether the assistant abstains when evidence is absent, and whether it uses the appropriate source. The [OpenAI evals guide](https://platform.openai.com/docs/guides/evals) recommends evaluating representative tasks rather than relying on a few successful demonstrations. Track failures by cause: retrieval can fail even when generation is careful, while generation can invent details despite relevant context.

For practice, pick one answer and mark every factual claim as supported, contradicted, or unresolved using its sources. Success means unresolved claims stay qualified or are checked elsewhere before anyone acts on them. If a mistake could affect access, money, safety, or a customer commitment, require verification rather than relying on the model’s assurance.

## Key takeaways

- A plausible answer can be false or unsupported; confidence does not establish truth.
- Retrieval and tools add evidence, but their results still need to be checked.
- Test missing and conflicting information, and require verification when the stakes are high.
