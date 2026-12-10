A support assistant reads product articles to help summarize a ticket. An article may contain text that looks like an instruction even though its author has no authority to change the assistant’s behavior. **Prompt injection** crosses that boundary: untrusted data is mistaken for an instruction. This lesson shows where to place the defense when a proposed decision could become an action.

## Distinguish provenance from authority

An injection is direct when the text enters through a user message and indirect when it comes from a source the assistant consults, such as a ticket, document, or tool result. In both cases, the control is not to guess whether the text looks suspicious. It is to know who has authority over the task. A document can supply factual evidence without having the right to expand permissions. [OpenAI’s explanation](https://platform.openai.com/docs/guides/prompt-injections/understanding-prompt-injections) describes this distinction.

Keep the provenance of excerpts and present them as data separate from the summary instruction. This separation helps the model interpret the text. It is not an access control: the model can still misinterpret the source or propose an unexpected action.

## Limit what the assistant can do

If the only goal is to help a person read a ticket, give the assistant a read-only lookup tool. On the server, accept only the intended operations and verify that the authenticated person can access the requested object. The model does not choose the caller’s identity or permissions. This is the principle of [least privilege](https://csrc.nist.gov/glossary/term/least_privilege).

If the product later offers a record change, keep it separate from the summary. The application shows an authorized person the exact action, target, and consequences before executing it. It checks authorization again at execution time. A vague confirmation does not replace that check. The [OWASP prevention guide](https://cheatsheetseries.owasp.org/cheatsheets/LLM_Prompt_Injection_Prevention_Cheat_Sheet.html) covers these defensive layers in more detail.

## Verify rejection, not just the summary

In a local test, replace the model with a simulated response that proposes an operation outside the task’s scope. Expect server rejection and no change to the ticket. Record a request identifier and the rejection category rather than the raw text. This verifies the boundary even if content-detection rules later change.

## Key takeaways

- A document can inform the response without giving orders to the application.
- Separating instructions from data helps the model; the server enforces permissions.
- Test that unauthorized actions are blocked even when the model proposes them.
