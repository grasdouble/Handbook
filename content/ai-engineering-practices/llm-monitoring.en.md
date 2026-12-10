A support team can report that sign-in drafts are getting harder to use even when infrastructure dashboards look healthy. Monitoring helps you notice patterns and choose a response. Here, the assistant uses a dated guide and synthetic, read-only tickets; people review drafts and confirm consequential changes.

## Separate the signals

Metrics are numeric measurements aggregated across requests: latency distributions, error counts, or the share of drafts requiring review. Logs are individual structured events, while traces connect operations in one request. These signals answer different questions: a metric can show that `source_missing` cases are rising, a trace can show what happened for one ticket, and a log can record the validation event. [OpenTelemetry metrics](https://opentelemetry.io/docs/concepts/signals/metrics/) describes counters, gauges, and histograms; [Prometheus histograms](https://prometheus.io/docs/practices/histograms/) are a reference for latency distributions. The [GenAI semantic conventions](https://opentelemetry.io/docs/specs/semconv/gen-ai/) may help align names, but check their current maturity.

## Measure the user-facing workflow

Start with a small set connected to decisions: end-to-end response latency, model or retrieval error rate, fallback rate, drafts that need human review, source-validation failures, and cost per completed draft if cost is a concern. For latency, use a distribution such as p95 rather than a single average; report the observation window and enough context to understand request volume. Break down errors by safe categories such as retrieval, provider, or validation. Avoid high-cardinality labels such as ticket IDs, user IDs, prompts, and full document titles; they can create operational costs and expose information.

Do not treat one metric as a quality verdict. Low latency does not mean the cited guide is correct; a review-rate change may reflect a different ticket mix, changed documentation, or a prompt update. For answer quality, use a distinct evaluation run or privacy-safe human-reviewed sample, and label its period and method. Operational metrics can indicate when to run that check, but do not replace it. Product teams may add [Langfuse observability](https://langfuse.com/docs/observability/overview) and [evaluation](https://langfuse.com/docs/evaluation/overview) tools, but keep access, retention, and redaction rules consistent across dashboards and telemetry stores.

## Connect alerts to a response

Set thresholds from an agreed support objective, a measured baseline, and the number of observations—not from a sample threshold copied into a tutorial. Alert only when someone has a clear action: investigate a rise in retrieval failures, pause a prompt rollout when a trusted quality check regresses, or route staff to the documented manual process when a dependency is unavailable. Decide who owns each alert, what evidence they should inspect, and how to disable draft generation safely. Start with a review notification if evidence is too sparse for paging.

Check that dashboards expose trends without exposing ticket content. A useful panel can show counts by error category, model version, and guide revision with privacy-safe labels. Revisit alert rules after product changes; a metric without an owner or response is decoration, while an alert without a safe action creates noise.

## Key takeaways

- Metrics aggregate behavior; logs capture events and traces connect steps in a request.
- Monitor task outcomes as well as latency, errors, and cost.
- Base thresholds on your objective and baseline, and assign each alert an owner and action.