An answer can sound calm and complete while quietly changing what a customer said. When you review one AI response, do not ask whether it sounds intelligent. Ask whether it is fit for the next decision, and what evidence would make that decision safe.

## Define the decision

Suppose a support assistant summarizes a damaged-delivery ticket: a box arrived with two mugs, one chipped, and the customer asks whether a replacement is possible. The summary “A replacement is on its way” adds a fulfillment action the customer never reported. A fluent sentence is not evidence that the action occurred.

Before scoring, name the response’s job. Is it an internal handoff, a message sent directly to the customer, or a trigger for an account action? The acceptable risk changes with the use. The [OpenAI evals guide](https://platform.openai.com/docs/guides/evals) recommends defining the task and test cases before judging outputs; the same discipline helps with a single draft.

## Check evidence before style

Use a small rubric with separate questions:

- **Accuracy:** Does each important claim match the ticket or a trusted system?
- **Task fit:** Does the summary preserve the information the next support agent needs?
- **Uncertainty:** Does it mark replacement approval and shipping as unconfirmed?
- **Clarity:** Can the reader tell reported facts from possible explanations?

For this example, “The customer received two mugs; one arrived chipped and they requested a replacement. Whether a replacement was approved or shipped is unconfirmed” passes the evidence check. “A replacement is on its way” fails accuracy, even if it is shorter and more polished. A known fact should be checked against its source; a claim that the source cannot answer should remain uncertain, not be upgraded into a guess.

This is the difference between hard and soft checks. Dates, quoted details, required fields, and calculations may be verifiable. Tone and readability need judgment, but they cannot compensate for a failed factual check. [HELM](https://arxiv.org/abs/2211.09110) also illustrates a multidimensional view of model quality rather than one magic score. [G-Eval](https://arxiv.org/abs/2303.16634) is a useful reminder that even an LLM judge only applies the criteria it is given. A vague rubric creates a confident-looking score, not a reliable decision.

## Match the review to the stakes

For a private draft, you may correct a weak phrase yourself. If the answer will be sent to a customer or lead to an account change, verify it against the original ticket and authoritative account data first. The [NIST AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework) treats evaluation as ongoing risk management: the cost of a wrong answer should shape the checks.

For a quick practice, underline every factual claim in a response and point to its source. Success means every claim is supported, and missing information is explicitly left unknown.

## Key takeaways

- Judge one response against its actual job, not its confident tone.
- Check claims against evidence before scoring clarity or style.
- When the source is silent, preserve uncertainty; raise review effort with the stakes.
