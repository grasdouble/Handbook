An LLM receives more than the text you just typed on screen. It may also receive instructions, earlier messages, or document excerpts, and then it still has to produce a reply. All of this must fit in its **context window**: the maximum number of tokens the model can process for a given request, including its output.

## Input and reply share the space

Take the ticket again. To produce its summary, the assistant might use the original message, an instruction such as “Summarize in two sentences,” earlier messages, and a requested output format. All of these use part of the window. The generated reply uses part of it too: if we fill nearly all the available space with input, there is less room for a long answer.

Imagine a work desk. You place the ticket, instructions, and useful notes on it; the reply also has to be written on that desk. A bigger desk lets you spread out more documents, but it does not guarantee that the right note will be consulted. Likewise, a larger context window lets a model receive more text without guaranteeing that every detail in a long exchange will influence the answer correctly.

## Choose what deserves to stay in context

Suppose the ticket has grown into a fifty-message thread: it contains repeated greetings, a discussion about the team’s availability, several troubleshooting attempts, and the line explaining that the password-reset emails arrive. Pasting everything may be possible, but the result can be more expensive and harder to control.

For a summary meant for the next support person, select the facts that change what to do: the customer cannot sign in, two resets have failed, the emails arrive, and the new password is rejected. Add the instruction and expected format. Leave out greetings and details that do not help explain the problem. But do not remove a fact just because it seems odd: if it could change the response, keep it or check it.

This preparation does not mean that a long message will always fail or that a short excerpt will always be enough. It gives you a way to make important information visible and save room for the reply. If necessary information will not fit, summarize secondary parts, process the thread in stages, or retrieve the relevant passage before asking for a synthesis.

## Try it with the ticket

Imagine you can provide only an excerpt. Choose the four useful facts above, then write an instruction asking for a summary without inventing the order’s status. Compare this with a prompt containing the whole conversation: did your selection preserve the facts the next person needs to take over the case?

## Key takeaways

- The context window includes relevant instructions, documents, and conversation history, as well as the generated reply.
- A larger window allows more text, but does not guarantee that every detail will be used faithfully.
- Keep the task and facts that change the answer visible; trim the rest carefully.