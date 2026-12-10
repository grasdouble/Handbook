This lesson focuses on function calling as a structured proposal from a model—not as a function the model executes. We will define a narrow request for searching dated sign-in documentation to help with a synthetic support ticket.

## Define a small contract

With function calling, an application describes an operation and its input shape to a model. The model may return a structured call proposal, such as a function name and arguments. That response is data: it does not run code, grant access, or prove that the request is valid. The application remains responsible for deciding whether and how to execute it.

The [Structured outputs lesson](/en/prompting-advanced/structured-outputs/) explains what a schema guarantees and what it cannot. Here the model is not filling in a response for the user interface: it proposes an operation name and arguments. The exact representation varies across the [OpenAI](https://platform.openai.com/docs/guides/function-calling), [Anthropic](https://docs.anthropic.com/en/docs/agents-and-tools/tool-use/overview), and [Gemini](https://ai.google.dev/gemini-api/docs/function-calling) APIs.

For example, the application could expose only a documentation search:

```json
{
  "name": "search_sign_in_docs",
  "description": "Search approved, dated sign-in product documents",
  "parameters": {
    "type": "object",
    "properties": {
      "query": { "type": "string" },
      "product": { "type": "string", "enum": ["Sign-in"] }
    },
    "required": ["query", "product"],
    "additionalProperties": false
  }
}
```

This is a provider-neutral illustration of a declared schema, not a complete provider request. A model's call proposal might name `search_sign_in_docs` with a query about the ticket's error. It is still only a proposal.

## Recognize a well-formed proposal

For `search_sign_in_docs`, the arguments `{"query":"reset email delayed","product":"Sign-in"}` match the contract. If `product` is missing or is `"Billing"`, reject the proposal. An extra `url` field also falls outside the contract: the model cannot extend the search to a source that the application did not make available.

Check the operation name separately from the arguments. Even a well-formed proposal can request a document the signed-in person cannot read. The “Execute a tool call” lesson covers authorization, execution, and matching the result to its call.

## Keep proposals distinct from actions

Use function calling when the model needs to propose an operation or its arguments and the application needs to read them unambiguously. If the workflow already knows both, run the search directly. Keep the contract narrow by leaving out fields the search implementation does not consume.

Try this check: `{"query":"reset email delayed","product":"Sign-in"}` arrives under the name `search_docs`. The arguments match, but the name is not the declared operation; the application must reject the proposal.

## Key takeaways

- Function calling produces a structured proposal; it does not execute the function.
- A narrow schema and application-side authorization define what can be requested.
- Treat invalid or unauthorized proposals as rejected input.
