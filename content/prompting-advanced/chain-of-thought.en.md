The customer says their card was charged twice for $48 and asks for a refund. A polished answer that says “refund approved” can still skip the important question: do payment records show two settled charges? For multi-step work, make intermediate results checkable instead of asking the model to reveal a private reasoning trace.

## Decompose the task into evidence

The chain-of-thought research by [Wei et al.](https://arxiv.org/abs/2201.11903) studied examples that show intermediate steps and found improvements on some tasks that require linked reasoning. That research does not mean every application should request a model’s full hidden reasoning. Long explanations can be hard to verify, expose irrelevant sensitive details, and still contain mistakes. A concise evidence field or a sequence of typed artifacts is easier to inspect.

For the ticket, split the job into stages. First, extract what the customer reports: two charges, $48 each, refund requested. Preserve a short quote or source span for each claim. Next, let application code query the payment processor and compare settled transactions for the order. Finally, draft a short response from the verified result, or send an unresolved case to a person. The intermediate extraction is a claim to check—not a conclusion that a refund is due.

A prompt can ask for a compact artifact rather than hidden thought:

```text
Extract only facts stated in the ticket.
Return JSON with reported_charge_count, reported_amounts,
refund_requested, evidence_quote, and unknowns.
Do not decide whether a refund is authorized.
```

The expected output might identify two reported amounts of 48 and quote the customer’s message. Your code can then test whether the record has two settled charges, calculate any eligible amount, and enforce policy. Those steps are independently checkable; the model’s explanation is not a substitute for them.

## Use model reasoning controls deliberately

Reasoning-capable models may perform internal reasoning without exposing it. OpenAI’s [reasoning guide](https://platform.openai.com/docs/guides/reasoning) describes effort controls, while Anthropic’s [prompt-engineering overview](https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview) emphasizes success criteria and evaluations. Start with a clear task and measure whether an effort setting improves the relevant cases; higher effort can add cost and latency, not factual guarantees. For arithmetic or policy checks that code can verify cheaply, use code.

If a reviewer needs to understand a decision, provide the source facts, the rule applied, and the outcome—not a raw scratchpad. Keep customer-facing text separate from internal artifacts, limit what you log, and never rely on hidden or visible reasoning as the only guardrail. If a staged result is missing evidence or conflicts with the system of record, stop and escalate rather than asking for a longer explanation.

## Key takeaways

- Break multi-step work into small artifacts that can be compared with the source or checked in code.
- Ask for concise evidence and unknowns, not private chain-of-thought.
- A convincing explanation is not verification; use authoritative records for consequential decisions.
