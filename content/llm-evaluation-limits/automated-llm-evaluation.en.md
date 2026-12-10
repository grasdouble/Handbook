When a support assistant handles thousands of tickets, reviewing every reply by hand is not practical. Automation can replay cases and catch regressions quickly, but only if each check measures a defined requirement. A green score is not a neutral verdict: the data, rubric, and judge model all shape it.

## Use the right check for each requirement

Start with a frozen set of representative inputs and expected outcomes. Run deterministic checks first for properties with an observable answer: does the output parse as the required JSON, include the ticket ID, avoid calling an unavailable tool, and preserve a required field? These checks are fast and repeatable. They cannot decide whether a summary is tactful or helpful.

For open-ended quality, use a written rubric and a model judge only for the dimensions it can assess consistently. [G-Eval](https://arxiv.org/abs/2303.16634) describes rubric-guided LLM evaluation; [OpenAI Evals](https://developers.openai.com/api/docs/guides/evals) and [graders](https://platform.openai.com/docs/guides/graders) distinguish test setup and grader types, including exact checks, similarity, model scoring, and code execution. A judge prompt should name the evidence it may use, define what counts as a failure, and require a concise reason tied to the output—not a generic quality score.

## Look for judge bias, not just judge agreement

An LLM judge may reward a longer response, favor one answer position, or prefer outputs that resemble its own style. [MT-Bench](https://arxiv.org/abs/2306.05685) documented position, verbosity, and self-enhancement biases. For two candidate summaries, compare A against B and then reverse their order; a preference that flips with position is not a stable signal. Check judge decisions against examples with known outcomes and inspect false passes as well as false failures. Agreement with a judge is not ground truth.

For a retrieval-based support assistant, keep retrieval and answer quality separate. [Ragas](https://docs.ragas.io/en/stable/concepts/metrics/available_metrics/) offers measures such as context precision and recall alongside response relevance and faithfulness. If the return policy was never retrieved, improving the generated wording will not fix the retrieval failure. A single blended score hides which component needs work.

## Gate releases with comparisons and audits

Compare each change with a named baseline and inspect regressions case by case. [Braintrust’s experiment comparison](https://www.braintrust.dev/docs/evaluate/compare-experiments) illustrates this useful pattern. Keep a fresh sample as well as frozen cases: repeated tests are reproducible, while new cases can expose drift or overfitting to the suite. When the judge, model, rubric, or retrieval index changes, rerun calibration; scores from different setups may not be comparable.

Finally, send a small, deliberately selected slice—wins, losses, close calls, and high-impact cases—to human review. [Braintrust’s human review guide](https://www.braintrust.dev/docs/annotate/human-review) describes using that feedback to validate scorers and find missed cases. Track disagreement, latency, and judge cost alongside task results. If a metric cannot be explained or repeatedly disagrees with audited examples, do not put it alone on the release gate.

## Key takeaways

- Automate clear, repeatable requirements; use rubric judges only for scoped quality questions.
- Test order, verbosity, and self-preference bias instead of assuming a judge is neutral.
- Compare against a baseline, separate failure modes, and audit cases the score may miss.
