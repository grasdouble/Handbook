The LLM we just studied does not process a ticket directly as a page that someone scans with their eyes. Before processing it, a **tokenizer** splits it into units called **tokens**. Understanding this split helps us estimate the size of a request, its possible cost, and how much room it will take up in the model’s context.

## A token is not necessarily a word

A token can be a common word, part of a word, punctuation, or a fragment that includes a space. The split depends on the tokenizer used by the model. So we cannot assume that one word always equals one token, or that a hundred-word English text will produce the same number of tokens as its French translation.

Take the ticket again: “I requested two password resets; the emails arrive, but the new password is rejected.” A human reader sees a sentence. The tokenizer turns its characters into a sequence of units suited to the model. Some common words may stay together; rare words, names, accents, code, or emoji may be split differently. The exact count depends on the tool and model.

## When a count is useful

Services may charge separately or differently for tokens received and tokens generated. A prompt reused across thousands of tickets can therefore cost more than a one-off experiment. Token counts also help tell us whether a request can fit in the **context window**—the model’s capacity for processing a particular exchange. That capacity is the subject of the next lesson.

Counting is most useful when it changes a decision: estimating the cost of repeated processing, shortening an overlong prompt, or avoiding a limit. For a short, one-off exchange, counting every token often adds little. A rough estimate based on word count can provide intuition, but it is not a reliable tally.

Use the tokenizer for the model you actually plan to use. A count from one tool does not automatically transfer to another model family: two models may split the same sentence differently. If the provider offers a counter or tokenizer, use that as your guide for estimating your own request.

## A short practical exercise

Look at the example ticket and estimate its token count by eye. Then, if you have access to the tokenizer for your model, compare your estimate with its result. Do not try to memorize the number. Instead, notice which fragments take more than one token and check that French and English do not necessarily split in the same way.

## Key takeaways

- A token is a text unit defined by a tokenizer; it is not always a whole word.
- Language and model choice can change the split and the token count.
- Count with the model’s tool when cost or a size limit could affect your decision.