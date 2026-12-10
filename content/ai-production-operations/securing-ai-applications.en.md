A support assistant drafts summaries from sign-in tickets and product documentation. Its purpose is narrow: help a signed-in employee review a ticket they already have permission to see. Use that purpose to decide which security checks belong at the application boundary, without asking the language model to enforce them.

## Check who may access each record

Start by drawing the boundaries between the employee, your application, and the systems holding the data. Authentication tells the application who is making the request. Authorization answers a different question: may that person read this particular ticket? Apply both on the server before reading the ticket. If the model asks a lookup tool for more material, that tool checks access again, using the authenticated identity from the application rather than an identity suggested by the model.

In this workflow the tools are read-only. The application does not give the assistant credentials for changing accounts or sending messages. Check request shape, file type, and size before processing, but do not confuse a valid request with an authorized one. The [Apps SDK security guide](https://developers.openai.com/apps-sdk/guides/security-privacy) describes the distinction in tool integrations.

## Protect data and bound work

Send only the excerpts needed for the summary, not a complete account history. Keep credentials on the server and out of the model context, and validate the shape of the draft before passing it to the interface. A well-formed draft is still a proposal, not permission to change a record. Staff can review it in the ticket workspace. If a provider processes the input, verify the applicable [data controls](https://developers.openai.com/api/docs/guides/your-data) for the endpoint you use.

Use request-size limits, timeouts, and per-user quotas to limit the work one request or user can trigger. If a dependency is unavailable, show the original ticket when the user is authorized to read it rather than presenting an unverified summary. Give operators a way to disable summarization without disabling ordinary support work.

## Keep useful evidence without copying the ticket

Record the request ID, operation, outcome, and policy version in a restricted audit log. Use distinct outcomes for access denied, upstream timeout, and invalid output, so reviewers can distinguish a blocked request from an outage. In a local fixture, try a valid ticket identifier for a synthetic record the employee cannot view. Expect access denial before inference, no summary, and a denial event without the ticket contents. The [OWASP LLM Top 10](https://genai.owasp.org/llm-top-10/) can help identify other boundaries to review.

## Key takeaways

- Authenticate the caller and authorize access at every data boundary.
- Give the assistant only the data and capabilities needed for the task.
- Bound work and record decisions without copying private content into logs.
