An assistant drafts sign-in ticket summaries. A cheaper model lowers the invoice for each call, but staff reject more drafts and the fallback runs more often. To tell whether you saved anything, measure the **cost per accepted task** instead of comparing token prices alone.

## Define what counts as success

For this workflow a draft is accepted when a reviewer can use it without substantive correction. Agree on that rule before the experiment. Divide total workflow spending by accepted tasks. Include model calls, retries, and fallbacks in the numerator even when the ticket produces no usable draft. In a separate metric, track staff review time if it is not already part of the cost. Keep a floor for acceptance and track response time so that a lower price does not hide a worse service.

Imagine a synthetic comparison on 1,000 tickets per configuration. The baseline costs USD 12 and produces 900 accepted drafts: about USD 0.0133 per draft. A cheaper configuration costs USD 10 and produces 700 accepted drafts: about USD 0.0143 each. Although the total invoice fell, the unit cost rose and fewer drafts could be used. These numbers illustrate the calculation, not expected savings.

## Test one lever at a time

If input spend dominates, remove repeated history the summary does not use and test quality on cases that depend on older context. If the same prompt prefix appears often, check the applicable [prompt caching terms](https://platform.openai.com/docs/guides/prompt-caching) rather than assuming every repeated call qualifies. If simple cases work with a smaller model, route that slice first. Recount retries and fallbacks on the same evaluation set, and sample the reviews so you can see where quality changed.

For background work that tolerates a delay, compare the [Batch API](https://platform.openai.com/docs/guides/batch) with the interactive path, using current prices and processing guarantees. For self-hosting, compare accelerator hours at realistic utilization, including idle periods. Quantization can reduce memory use but may change accuracy and throughput; measure both before counting it as a saving.

## Keep the change reversible

Set a budget, a quality floor, and a rollback condition before rollout. Include per-task usage and outcome in the metrics without copying ticket contents. Compare like for like: if today includes more long tickets than yesterday, a raw average tells you as much about traffic as about the change. Keep the option to restore the baseline if quality or response time drops beyond your agreed limit.

## Key takeaways

- Compare cost per accepted result, including failed and repeated work in the cost.
- Isolate one change and watch quality, retries, and delay on the same traffic mix.
- Define rollback conditions before changing production routing or processing.
