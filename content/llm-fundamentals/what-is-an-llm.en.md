We have followed a support ticket through several AI methods. Now let’s look at the one that can write its summary: a **large language model**, or **LLM**. The goal of this lesson is simple: understand what an LLM does when it generates text, and what that task does not guarantee.

## A model trained on language

An LLM is a computer model trained on large collections of text. During training, it learns patterns in how pieces of text follow one another. When we give it an instruction and a ticket, it uses the context in front of it to generate a continuation, one piece at a time.

Those pieces are called **tokens**. A token can be a word, part of a word, punctuation, or another fragment. We will look more closely at tokens in the next lesson; for now, remember that the model does not receive an abstract idea of the ticket: it processes a sequence of tokens.

Take our ticket: after two password-reset requests, the emails arrive, but the new password is rejected; an order is waiting. An instruction might say: “Summarize this ticket in two sentences. Do not add facts that are not in it.” The model receives both the instruction and ticket text as context, then generates a summary from that context.

## Predicting a continuation is not fact-checking

To generate text, the model estimates which token could follow the ones it has already received or produced. It selects a token, adds it to the sequence, and repeats. This repeated prediction can produce a grammatical sentence that fits the instruction. It is not an automatic lookup in the customer’s account or a guaranteed comparison with an official database.

That difference matters in a summary. The model might write “the order is delayed” because that continuation seems plausible in a support conversation, even though the ticket only says the order is waiting. The sentence can be fluent while going beyond the source. On the other hand, giving the model the ticket text gives it useful material to summarize, but does not guarantee that it will repeat every detail correctly.

## How to read an LLM’s output

Think of an LLM as a language generator conditioned on its context, not as a witness who knows what really happened. A good instruction can guide the summary’s length, tone, and format. It cannot turn the model into a fact checker. For a creative task or a first rewrite, this ability can be very useful. If a summary will guide a support decision, compare its claims with the original ticket.

Try this check mentally: “The customer requested two resets” is directly supported by the ticket. “The order has shipped” is not. The distinction between those statements will remain useful as we study tokens, context windows, and LLM limitations.

## Key takeaways

- An LLM is trained to generate text from the context it receives.
- It produces a continuation by predicting tokens one at a time.
- Plausible wording is not verification: compare important facts with the source.