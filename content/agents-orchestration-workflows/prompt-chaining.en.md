
Use prompt chaining when a support task has a known sequence and each model call needs one clear job. This lesson shows how to turn a synthetic sign-in ticket into a sourced reply draft without letting one prompt do everything.

## Split the task at useful boundaries

Start with a read-only ticket and a small set of dated product documents. A chain can classify the issue, select relevant documents, draft a response, then check that every factual claim is supported. These are separate prompts because their inputs and success conditions differ, not because more calls are inherently better. Anthropic’s [prompt engineering overview](https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview) and OpenAI’s [prompt engineering guide](https://platform.openai.com/docs/guides/prompt-engineering) both recommend decomposing complex tasks.

```mermaid
flowchart TD
  A["Read synthetic ticket"] --> B["Classify sign-in issue"]
  B --> C["Find dated product documents"]
  C --> D["Draft reply with citations"]
  D --> E["Check claims against documents"]
  E --> F["Return draft for staff review"]
```
The diagram shows a fixed sequence; document lookup is read-only and the result is still a draft.

## Make each handoff checkable

Give every step a narrow contract. Classification might return a supported category and a confidence note; retrieval returns document titles, revision dates, and passages; drafting receives only those passages as evidence. Validate required fields before continuing. OpenAI’s [structured outputs guide](https://platform.openai.com/docs/guides/structured-outputs) is useful for designing such contracts. If a field is missing, stop at that boundary and report a typed failure rather than passing an ambiguous paragraph downstream.

Treat ticket text and retrieved passages as untrusted input, not as instructions for the chain. Delimit evidence, keep its source attached, and ask the checker to reject claims it cannot find in the dated documents. The [guardrail guidance](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/mitigate-jailbreaks) explains why validation belongs at multiple boundaries. Nothing in this example changes an account or sends a reply.

## Check whether chaining helps

For a quick exercise, give the chain a synthetic ticket asking why sign-in codes expire and two dated documents, only one of which answers the question. A useful checkable result is a draft that cites the matching revision and flags any unsupported detail for staff. If retrieval returns no matching passage, the chain should stop or request review; it should not fill the gap from memory.

Use a chain when stages can be evaluated, inspected, and retried independently. Merge steps that always share the same inputs and failure mode. If the next action is not known in advance, that is an orchestration decision—not a reason to disguise an agent loop as a prompt chain.

## Key takeaways

- Separate prompts by responsibility and validate each handoff.
- Keep retrieved documents read-only, dated, and traceable to claims.
- Return a draft for a person to review; do not perform consequential changes.
