When a support draft is confusing, a structured log should tell you what the application attempted without copying the ticket into every diagnostic system. This lesson uses a synthetic, read-only sign-in ticket and a dated guide; the goal is to record useful events while protecting the person described by any real ticket.

## Record events, not conversations

A log is a time-stamped record of one event, such as a retrieval result, a model attempt, or a validation failure. Unlike a trace, a log entry is not by itself the complete parent-and-child story of a request. Unlike a metric, it is not an aggregate over many requests. The [OpenTelemetry logs model](https://opentelemetry.io/docs/concepts/signals/logs/) explains the common signal; the [GenAI semantic conventions](https://opentelemetry.io/docs/specs/semconv/gen-ai/) provide a useful vocabulary for AI-related attributes, though you should confirm their current status before treating names as stable.

For each model attempt, record an opaque request or trace identifier, service and environment, requested model, response status, duration, retry or fallback outcome, and provider-reported token counts when available. For retrieval, record a document identifier and revision date, not the document text. For validation, record a category such as `missing_source` or `needs_review`, not a copy of the output. These fields help distinguish a missing guide from a failed model call while keeping the record useful for support.

## Redact before data reaches a sink

Do not put raw tickets, full prompts, generated replies, credentials, email addresses, or account identifiers in routine logs. A short character-truncated preview is not redaction: sensitive details can remain, and truncation can cut the useful part while retaining a secret. Instead, remove or replace sensitive fields before prompt construction and log only approved metadata, such as whether redaction occurred and how many fields were removed. A hash of low-entropy or sensitive text can still be guessed; do not treat it as anonymization.

The [OWASP Logging Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html) is a useful checklist for limiting sensitive data and access. Define retention and access for logs, restrict diagnostic exports, and test redaction with synthetic values. Apply the policy consistently to retries and failures, because error messages can include request fragments. Vendor interfaces such as [Langfuse](https://langfuse.com/docs) can aid inspection, but they must follow the same data rules as your other sinks.

## Make an event actionable

Suppose staff report that a draft cited the wrong edition of the fictional “Sign-in recovery guide, 2026-10-01.” A safe event can show the opaque request ID, selected revision, model attempt status, and a `source_mismatch` validation category. The trace can then show how those steps were connected; metrics can show whether this category is increasing across requests. Keep identifiers non-identifying and scoped, and link to restricted records only through approved access controls when an investigation genuinely requires them.

Review a sample event with support and security colleagues. Can they identify the failed stage and next action without seeing the ticket contents? If not, add a safe status field or error category rather than broadening the log to include raw text.

## Key takeaways

- Logs capture structured events; traces show request relationships and metrics aggregate behavior.
- Minimize fields and redact before prompts, logs, traces, and diagnostic exports.
- Treat hashes and truncated previews as sensitive unless proven otherwise.