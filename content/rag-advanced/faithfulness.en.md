An answer can cite the right support document and still add a claim that the document never makes. This lesson helps you check claim-level faithfulness for an internal sign-in support assistant, while keeping faithfulness distinct from retrieval recall, answer completeness, and source freshness.

## Judge claims against retrieved context

Faithfulness asks whether factual claims in a generated answer are supported by the context the system actually retrieved. Break the answer into checkable claims rather than rating the whole paragraph as “good.” Suppose a synthetic, read-only ticket says that sign-in hangs after SSO, and the assistant retrieves a dated support guide. If the guide supports “the guide covers federated sign-in,” but says nothing about an account being locked, the first claim may be supported and the second is not. A source ID beside both sentences does not make both faithful.

A simple claim-level score is supported factual claims divided by all factual claims assessed. For example, two supported claims out of three gives 2/3. If an answer has no factual claims, the ratio is undefined; report that case separately. State how your evaluator treats compound claims, opinions, and unanswerable statements; changing the claim-splitting method changes the denominator. The [FactScore paper](https://arxiv.org/abs/2305.14251) illustrates atomic-fact assessment, and the [Ragas faithfulness metric](https://docs.ragas.io/en/latest/concepts/metrics/available_metrics/faithfulness/) offers an automated way to assess support against retrieved context. Treat model-based scores as review signals, not infallible proof.

## Keep neighboring questions separate

Faithfulness is not recall. Recall compares retrieved relevant items with the full set of relevant items in a labeled corpus; faithfulness compares answer claims with the context supplied to the model. If the correct procedure was never retrieved, the answer can be faithful to an incomplete context yet fail to answer the question. Conversely, retrieval can include the right procedure while the answer invents an unmentioned exception. Use retrieval labels for the first failure and claim review for the second.

Faithfulness also does not establish that a source is current, authoritative, or correct. A model can faithfully repeat an outdated product guide. Record document date and version, choose the applicable approved source, and evaluate freshness separately. [TruLens](https://www.trulens.org/) can help connect groundedness checks to retrieval traces; inspect the original passage when a check flags a claim. A missing or ambiguous passage should lead the assistant to say it cannot confirm the answer, not to fill the gap with a guess.

## Apply a safe review contract

For a small evaluation, give reviewers a synthetic ticket, the exact retrieved passages, and the generated answer. Ask them to mark each factual claim as supported, contradicted, or not established by those passages, and note the source and date. Compare automated flags with human judgments on consequential support guidance. The assistant may retrieve and summarize documents in a read-only sandbox; it must not change sign-in settings or accounts. A human with the right authority confirms any consequential step using the approved procedure.

Do not adopt a universal unsupported-claim threshold from an example. Define a release rule using your own representative cases and risk tolerance, and report the numerator, denominator, claim-splitting rules, and source scope. That makes a score interpretable and prevents a change in evaluator behavior from looking like a product improvement.

## Key takeaways

- Check each factual claim against the retrieved passage; citations alone are not evidence.
- Faithfulness, retrieval recall, completeness, and source freshness answer different questions.
- When evidence is missing or stale, say so and leave consequential decisions to an authorized human.
