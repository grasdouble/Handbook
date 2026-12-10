Use this lesson to turn an AI feature idea into a small, supportable product change. We will use an internal assistant that drafts sign-in support replies from dated product documentation and a synthetic, read-only ticket; a person confirms any consequential change.

## Start with a bounded outcome

Write down what a successful interaction means before choosing a model or framework. For this assistant, the goal is to draft a concise reply that cites the applicable sign-in guide and identifies uncertainty. It does not reset credentials, change account settings, or decide who is authorized. Those boundaries make the objective testable: the draft uses the supplied guide, does not invent a policy, and asks for review when the case is ambiguous.

Use a dated, fictional document such as “Sign-in recovery guide, 2026-10-01” and a ticket fixture such as `TKT-SYN-014`. Replace names, email addresses, tokens, and account identifiers with synthetic values before they enter prompts or observability systems. A realistic workflow does not require real customer data.

## Separate the product from its dependencies

Keep the user-facing application responsible for identity, authorization, consent, and the final review step. A retrieval component can return only documents approved for this support task, including their title and revision date. A model adapter can send the minimum redacted context to a selected model and return a draft plus source references. Application code validates that result and presents it; it does not treat generated text as permission to act.

This separation is more useful than scattering provider-specific calls through screens and business rules. It also makes failures visible: missing documentation can produce a clear “needs review” result rather than an invented answer. If a later workflow proposes a consequential account change, a human must inspect the proposal and explicitly confirm it through the ordinary authorized product path. The model never receives a tool that can change an account. Provider formats differ: the [OpenAI Responses API](https://platform.openai.com/docs/guides/responses-vs-chat-completions) and [Anthropic tool-use guide](https://docs.anthropic.com/en/docs/agents-and-tools/tool-use/overview) illustrate why an adapter should isolate request and tool semantics.

## Make each change comparable

Keep a small set of synthetic cases for common sign-in questions, outdated guidance, missing sources, and ambiguous requests. For each change, note the question being tested: did a new prompt improve source-grounded drafts without weakening the review boundary? Use the same fixtures when comparing versions, and inspect examples as well as a summary score. A prompt edit, a retrieval update, and a model change are separate variables; changing all three together makes a result hard to explain. The [OpenAI Evals guide](https://platform.openai.com/docs/guides/evals) is a useful reference for criteria-based comparisons.

For an early feature, choose the simplest architecture that meets the agreed privacy and product needs. Add a gateway, a second model, or elaborate tracing only when a stated requirement warrants it. Keep a way to disable draft generation and return staff to the documented manual process. Operational readiness is not a promise that an answer is always fast or right; it is the ability to detect uncertainty, protect data, and recover safely.

## Key takeaways

- Specify one user outcome and the actions the assistant must never perform.
- Keep identity, authorization, and confirmation in the application, not in generated text.
- Use synthetic fixtures to compare one change at a time.