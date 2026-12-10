The assistant retrieves a whole sign-in chapter when the ticket asks about one recovery step. In this lesson, you will choose chunk size by testing whether a passage contains enough context to answer a real question without bringing unrelated material along; there is no universal token count to copy.

## Set the unit before the limit

Begin with the semantic unit identified during chunking: perhaps one FAQ answer, a short guide section, or a complete explanation that spans adjacent paragraphs. Size is a limit applied after that boundary choice, not a substitute for it. A small passage can lose a condition that changes the answer; a large one can combine unrelated procedures and make citations vague. The [Cohere chunking guide](https://docs.cohere.com/page/chunking-strategies) contrasts content-independent and content-dependent approaches, while the [LlamaIndex node parser guide](https://docs.llamaindex.ai/en/stable/module_guides/loading/node_parsers/) describes sentence- and token-aware splitting. Use the tokenizer for the embedding model you actually run, not character count or another model's token estimate; the [OpenAI tokenizer](https://platform.openai.com/tokenizer) is useful when that is your chosen provider.

Then define constraints: the model's maximum input, the prompt space reserved for instructions and the answer, and any provider request limits. Treat these as ceilings, not recommended chunk sizes. A chunk that fits the embedding endpoint can still be too large for retrieval to distinguish its useful sentence. Conversely, shrinking every passage to a tiny fixed number can multiply near-duplicates and split prerequisites from instructions. Keep each profile tied to a source type and a reason, rather than labeling one size “best for RAG.”

## Compare on a small question set

Make a test set from the dated sign-in guides and read-only synthetic tickets. Include a direct question about one step, a question whose answer depends on a nearby condition, and a question that should not match a neighboring recovery procedure. For each candidate profile, inspect the retrieved passage and citation, whether the expected source section appears in the shortlist, how much irrelevant text is carried forward, and the token cost. Record the same measures for each profile; do not infer a better setting from one attractive demo answer. Retrieval measures such as hit rate or reciprocal rank can help, but a person should also check whether the returned passage is precise and sufficient.

Choose the smallest profile that preserves the required answer context and gives acceptable retrieval results for the test set. If the needed evidence falls beyond the configured candidate limit, first distinguish a sizing issue from poor boundaries, filters, or retrieval. If a single source section remains too long, split within its structure and keep its heading attached. Recheck when source formats, embedding models, prompts, or query patterns change. This decision is not permanent: store the profile or splitter version with the index so you can explain and reproduce what produced each passage. Size tuning should reduce irrelevant context without erasing the evidence a support specialist needs to verify the answer.

## Key takeaways
- Start from a meaningful source unit; treat token limits as ceilings, not defaults.
- Compare candidate profiles on representative questions and inspect both relevance and context.
- Choose the smallest passage that preserves the evidence and can be retrieved reliably.
