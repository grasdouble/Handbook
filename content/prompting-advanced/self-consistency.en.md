For the same ticket—“My card was charged twice for $48; please refund the extra charge”—several model samples may all label it `billing`. That agreement can help reveal whether a classification is unstable. It does not show that the customer was charged twice or that a refund is allowed.

## Vote on a defined answer

Self-consistency, described by [Wang et al.](https://arxiv.org/abs/2203.11171), samples multiple reasoning paths and selects a common final answer rather than relying on one sampled path. It can be useful for bounded tasks such as classification or extraction, where an occasional inconsistent answer is costly. Define the answer space first and normalize it before counting: `Billing`, `billing`, and `billing ` should not become three different votes. A schema with a small enum is safer than comparing free-form explanations; see [Structured Outputs](https://platform.openai.com/docs/guides/structured-outputs).

Keep the prompt, model, and task identical across samples while allowing enough sampling variation to explore alternatives. For the ticket, sample a category such as `billing | account | bug`, not an open-ended paragraph. If the samples split between categories, return “unresolved” or ask for review rather than silently selecting a winner. Choose any agreement threshold from evaluation on representative, labeled cases—not from a universal percentage.

## Agreement is not verification

A majority can repeat the same mistake. Samples from one model can share blind spots, use the same misleading context, or confidently follow an incorrect assumption. If all five outputs say `billing`, that is evidence of agreement about the label, not evidence that two charges settled. The model also cannot establish that policy permits a refund. Verify those facts against payment records and enforce the refund rule in application code.

Measure the technique on held-out examples with known labels: compare single-sample accuracy with multi-sample accuracy, inspect errors that remain correlated, and check whether abstaining on disagreement helps. Include ambiguous tickets and cases with missing payment evidence. A stable wrong answer is still wrong, so keep external checks for any consequential action.

## Budget for extra samples

Each sample costs tokens and adds latency; concurrent calls also consume request and token limits. OpenAI’s [optimization guide](https://developers.openai.com/api/docs/guides/model-optimization) and [evals guide](https://developers.openai.com/api/docs/guides/evals) recommend measuring model behavior, while its [rate-limit guide](https://platform.openai.com/docs/guides/rate-limits) explains why repeated calls affect capacity. Start with a small fixed sample count, cap output length, and stop early only if your evaluated policy makes that safe. Keep all samples for debugging only when privacy and retention rules permit; do not log unnecessary customer data.

## Key takeaways

- Normalize a constrained final answer before voting across samples.
- Agreement measures consistency, not truth; samples can share the same error.
- Evaluate the benefit against labeled cases and verify important facts independently.
