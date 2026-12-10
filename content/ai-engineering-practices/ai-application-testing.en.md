A test strategy for an AI feature must prove what the application controls, even when generated wording varies. This lesson uses an internal sign-in support assistant with a dated guide and a synthetic, read-only ticket. The assistant drafts text; a person reviews it and confirms any consequential account change through the existing authorized workflow.

## Test product guarantees deterministically

Begin with ordinary application contracts: the signed-in staff member can see only authorized support material, retrieval returns the expected guide revision, required output fields validate, and a draft cannot itself alter an account. [JSON Schema](https://json-schema.org/overview/what-is-jsonschema) can describe a structured response shape, but schema validity alone does not establish that the answer is correct. Keep business authorization and confirmation checks in application code.

Use a synthetic fixture such as `TKT-SYN-014`, a fictional “Sign-in recovery guide, 2026-10-01,” and a controlled model response or stub. A deterministic test can submit that ticket, verify that the expected source revision appears, and assert that the account-change endpoint was not called. Another case can omit the guide and require a “needs review” state. Tests should also check that names, emails, credentials, and account identifiers are replaced before model requests and excluded from logs. Do not send real customer data to a test provider merely to make a test feel realistic.

## Put each check at the right layer

Unit and integration tests are good for authorization rules, redaction, retrieval filters, response validation, and confirmation state. Browser tests with [Playwright](https://playwright.dev/docs/intro) can verify the user-visible contract: the draft cites its guide, the review control is present, and no consequential request is submitted before staff confirmation. Stub the model and ticket service so the test is repeatable and side effects remain local. Assert the resulting state and blocked action, not an exact paragraph of generated prose.

A fixed model stub can verify application contracts, not open-ended answer quality. To review a single response against its use and evidence, see the public lesson [How to evaluate an AI response](https://handbook.grasdouble.fr/en/llm-evaluation-limits/how-to-evaluate-an-ai-response/). Rerunning evaluations when the system changes belongs to the continuous-evaluation workflow, not to a deterministic test assertion. Instrumentation such as [OpenTelemetry](https://opentelemetry.io/docs/specs/semconv/gen-ai/) can help diagnose a failure, but a trace is not itself a test assertion.

## Make failures reproducible and safe

For each bug, preserve a minimal synthetic fixture that reproduces the relevant behavior, then add a deterministic assertion at the layer that owns the guarantee. Keep test inputs free of real personal data, and ensure the test environment cannot reach production ticket or account systems. If a browser test fails, its report should identify the violated contract—wrong source, missing review, or attempted action—without printing prompts or ticket content.

A strong suite does not promise that every model response will be identical. Keep its assertions tied to application-owned guarantees; a passing test confirms those contracts, not that every generated answer is accurate or useful.

## Key takeaways

- Use deterministic tests for application-owned permissions, redaction, validation, and confirmation.
- Stub models and services; do not make test realism depend on real customer data.
- Evaluate variable answer quality separately from product contracts.