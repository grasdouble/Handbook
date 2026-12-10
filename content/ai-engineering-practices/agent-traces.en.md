When a sign-in support draft cites the wrong document, a trace should show the sequence that produced it, not just a timeout beside a successful response. This lesson follows one synthetic, read-only ticket through retrieval, drafting, validation, and human review while keeping ticket contents out of trace attributes.

## Follow one request through its spans

A trace connects timed operations called spans under one request context. The root span can represent the support interaction; child spans can represent authorized document retrieval, a model attempt, and output validation. Parent-child relationships show ordering and, where work is parallel, which operation belongs to which part of the request. This is different from a log’s individual event and a metric’s aggregate across many requests.

[OpenTelemetry traces](https://opentelemetry.io/docs/concepts/signals/traces/) provide a portable foundation. Tools such as [LangSmith](https://docs.smith.langchain.com/) or [Langfuse](https://langfuse.com/docs) may add workflow-oriented inspection, but the same privacy policy must apply to exported spans. The [GenAI semantic conventions](https://opentelemetry.io/docs/specs/semconv/gen-ai/) can inform attribute names; check their maturity and your instrumentation version before depending on a field as a fixed contract.

```mermaid
sequenceDiagram
    participant Staff
    participant App as Support application
    participant Docs as Approved docs
    participant Model as Model service
    Staff->>App: Submit synthetic ticket
    App->>Docs: Retrieve current approved guide
    Docs-->>App: Return guide revision
    App->>Model: Request redacted draft
    Model-->>App: Return draft and source reference
    App->>App: Validate source and review status
    App-->>Staff: Present draft for human review
```
Caption: Spans follow the request path; validation and staff review remain application responsibilities.

## Add decision context without ticket content

Useful attributes include a trace identifier, operation name, status, duration, model alias, retry count, and approved document revision. Record the selected tool or validation category only when it is safe and necessary. Avoid raw prompts, replies, names, email addresses, authentication tokens, account IDs, or full document text. Truncating a prompt is not dependable redaction, and a hash can still expose predictable text. Prefer categorical values such as `source_missing` or `review_required` and opaque, short-lived correlation IDs.

If a model attempt fails and the request is retried, represent the attempt and its parent relationship accurately. This lets an investigator distinguish a slow document lookup from a failed generation, or see that validation rejected a draft after a successful model response. End spans reliably on both success and failure so an abandoned operation does not appear to continue forever. Keep trace retention, access, and export destinations aligned with the policy for the underlying support system.

## Use the trace to ask a focused question

For a report that the wrong guide was cited, follow the trace from the request root to the retrieval span and compare the recorded revision with the intended dated guide. Then inspect the validation result and final review status. The trace helps locate where the sequence diverged; it does not by itself prove answer quality or show how common the problem is. Use an evaluation set for correctness and aggregate metrics for rates. A useful trace lets an authorized responder identify the last successful step and the next failed or rejected step without exposing the ticket itself.

## Key takeaways

- Traces connect spans into one request story; logs record events and metrics summarize populations.
- Capture safe operation metadata and explicit failure status, not raw ticket text.
- Use traces to locate a failure, then use evaluations or metrics to assess its scope.