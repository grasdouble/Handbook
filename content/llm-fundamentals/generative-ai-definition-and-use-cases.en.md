After this lesson, you should be able to decide whether generative AI is a sensible tool for a task and name one check its output needs. Suppose a support team wants to turn a customer’s long ticket into a short, courteous reply. A model can draft that reply, but the team still needs to check that it reflects the ticket rather than merely sounding convincing.

## Generation is one kind of AI task

Generative AI describes systems that produce new content—such as text, images, audio, or synthetic data—from patterns learned during training. That differs from a classifier, which selects a label from a fixed set, or a rules-based program that follows explicit conditions. The [Google machine-learning glossary](https://developers.google.com/machine-learning/glossary/generative) gives a concise definition.

“New” does not mean created from nothing or guaranteed to be original. A model learns statistical patterns from examples, then uses them to form an output for an input or prompt. Text generators commonly produce a sequence of tokens; image generators may use a different method, such as a diffusion process that gradually turns noise into an image. The [Transformer paper](https://arxiv.org/abs/1706.03762) and [diffusion paper](https://arxiv.org/abs/2006.11239) describe influential approaches, not a rule that every generative system uses the same architecture.

## Choose it for an open-ended output

For the support ticket, generation is useful if the goal is a draft, a summary, or several alternative phrasings. It is less suitable as the sole mechanism for deciding a refund amount, confirming an account state, or applying a fixed policy. Those decisions need reliable data, explicit rules, or a separately evaluated prediction model. A generated answer can still be grounded in trusted records, but the application must supply those records and check the answer against them.

A practical first test is to state the requested output and its acceptance check. For example: “Draft a reply in two sentences using only the facts in this ticket; do not promise a resolution.” A reviewer can check that each claim is supported and that the draft makes no unauthorized commitment. If the task is instead “route this ticket to one of five teams,” compare a classifier with a generator and measure which meets the requirement more reliably.

## Keep plausibility separate from truth

Generative systems can produce fluent statements that are false, incomplete, or inconsistent with the supplied context. This is often called a hallucination; the [Anthropic guide to reducing hallucinations](https://docs.anthropic.com/en/docs/test-and-evaluate/strengthen-guardrails/reduce-hallucinations) recommends ways to reduce and check that risk. A confident tone is not evidence.

Use a generator where variation or synthesis is valuable, then match the review to the stakes. Check every claim that could affect a customer, and use conventional software or a qualified person for decisions that require exactness or expertise. For an image draft, check rights and visual details; for a ticket reply, verify policy and account facts.

## Key takeaways

- Generative AI produces open-ended content; it is not the same task as selecting a fixed label or following a rule.
- Pick it when drafting or synthesis helps, and define what a good output must satisfy.
- Plausible output can be wrong, so verify consequential claims against trusted sources.
