A ticket summary can look polished and still mislead the support team. That is the central point about LLM limitations: a model can produce fluent text from the context it receives, but fluency does not prove that everything is accurate or that nothing important was left out.

## Separate evidence from guesses

Take the ticket again: the customer cannot sign in, requested two password resets, receives the emails, but the new password is rejected. They also mention an order that is waiting. A summary such as “The order is delayed because the account is locked” contains two claims that are not in the ticket: the delay and its connection to the account.

This mistake is easy to miss because the sentence sounds coherent. An LLM generates text from learned patterns and available context; it does not automatically access the account or order history to confirm what it says. Even when given the source, a model can misread, omit, or rephrase a detail in a way that changes its meaning.

## Make the summary checkable

A useful instruction asks the model not to add facts and to flag what the source does not specify. For example: “Summarize the problem in two sentences. Separate facts in the ticket from unknowns. If the order’s status is not given, say it is unknown.” This can reduce guesses, but it is not a guarantee: the output still needs to be checked.

Compare each important claim with the original ticket. “Two resets were requested” is explicitly present. “The order is delayed” is not. “The password is rejected” describes the reported problem; it does not prove its cause. If information is missing, state that it is unknown rather than asking the model to guess.

## Match verification to the use

For an internal draft with no consequences, a quick check may be enough. If the summary triggers an account action, goes directly to a customer, or affects an important decision, a person should compare it with the source and consult authoritative systems. The higher the cost of an error, the less reasonable it is to rely on an LLM’s output alone.

Good evaluation does not depend on one successful demo. Test the kinds of tickets the team actually receives, including ambiguous messages, conflicting details, and missing information. Check separately that the summary keeps useful facts, does not invent new ones, and flags unknowns. Repeating the same prompt is not a substitute for this check: a convincing answer can change with slightly different wording.

## Key takeaways

- Fluent text is not proof of accuracy; LLMs can omit or add details.
- Compare important claims with the ticket and distinguish facts from unknowns.
- Before important actions, check the source and involve a person or trusted system.