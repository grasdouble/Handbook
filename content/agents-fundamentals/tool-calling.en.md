This lesson distinguishes a model's structured call proposal from the application's tool-execution contract. We will follow a support assistant that reads a synthetic sign-in ticket and approved, dated product documents, then returns a draft for human review.

## From proposal to result

This lesson starts when the application receives a call proposal. The model does not call the search service itself: the application decides whether the read is authorized and matches the result to the original call. Providers use overlapping terms: OpenAI describes [function calling](https://developers.openai.com/api/docs/guides/function-calling), Anthropic uses [`tool_use` and `tool_result`](https://docs.anthropic.com/en/docs/agents-and-tools/tool-use/how-tool-use-works), and [Gemini](https://ai.google.dev/gemini-api/docs/function-calling) pairs the result with the call identifier.

The contract is more than a schema. It defines which tools are available, what arguments each accepts, what access the executor uses, what counts as a successful result, and how the run stops. A documentation search might accept a short query and a fixed product name. Its executor uses the signed-in support worker's read-only access and returns document IDs, dates, and relevant excerpts—not a general-purpose data connection.

## Own the loop

On each model turn, the application either receives a final response or one or more proposed calls. Before any call runs, an allowlist and schema validator reject unknown names or malformed arguments. Authorization is checked independently of model output. Each permitted read has a timeout and a bounded result size; the application records the call ID, selected tool, result IDs, and outcome. It returns results linked to their calls so the model can continue with the right context.

```mermaid
sequenceDiagram
  participant User as Support worker
  participant App as Application
  participant Model as Model
  participant Check as Validator
  participant Search as Read-only search
  participant Log as Run log

  User->>App: Submit synthetic ticket
  App->>Model: Send ticket and tool definitions
  loop Until final draft or hop limit
    Model-->>App: Final response or call proposal
    alt Read proposal received
      App->>Check: Check name, arguments, and access
      alt Request permitted
        Check-->>App: Permit read
        App->>Search: Run permitted document search
        Search-->>App: Dated excerpts and document IDs
        App->>Log: Record call and outcome
        App->>Model: Return result with call ID
      else Request rejected
        Check-->>App: Reject request
        App->>Log: Record rejection
        App->>Model: Return rejection with call ID
      end
    else No call proposed
      App-->>User: Return cited draft for review
    end
  end
```
This sequence shows the application—not the model—validating and executing each read.

## Stop safely

Cap model turns and elapsed time so a repeated search cannot continue indefinitely. If a call is rejected, a search fails, the evidence is insufficient, or the limit is reached, stop with an honest status and route the ticket to a person. Do not retry forever or silently substitute a broader tool. The example has no write or send operation: a human must confirm any consequential account change through the normal support process.

Use tool calling when the model needs fresh state or must choose which permitted read will help. If the application already knows the next operation, a direct call is simpler. To check a design, trace one proposal from its name and arguments through authorization, execution, result correlation, logging, and the final stopping decision. Every link belongs to the application's contract.

## Key takeaways

- Match each result or rejection to its original call proposal, even when several arrive together.
- Validate, authorize, bound, and log every tool operation outside the model.
- Keep tools read-only here and escalate consequential changes to a person.
