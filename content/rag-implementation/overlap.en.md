A sentence in a sign-in guide says a recovery code expires only after a condition stated at the start of the next passage. If a boundary separates those facts, the assistant may retrieve an incomplete instruction. In this lesson, you will use overlap only to address a demonstrated boundary loss, not as a universal setting.

## Decide whether a boundary needs overlap

Overlap repeats a portion of neighboring chunks. It can preserve a phrase, definition, or condition that crosses a mechanical split, but it does not repair bad extraction, missing source text, or a boundary placed in the middle of a table. First try a structure-aware boundary: keep a complete answer, speaker turn, or short section together. Strong natural boundaries can need no overlap at all. If a long passage must be split, choose the repeated span in the same unit used for chunk size, such as tokens, and keep enough to recover the boundary-dependent meaning. Do not copy a fixed percentage from another corpus; appropriate overlap depends on the source structure and questions.

There is a direct cost. Repeated text is embedded and stored again, so more overlap can raise processing cost and create several near-identical search hits. The [LangChain splitter concepts](https://python.langchain.com/docs/concepts/text_splitters/) and [LlamaIndex node parsers](https://docs.llamaindex.ai/en/stable/module_guides/loading/node_parsers/) expose overlap as a choice; the [OpenAI embeddings guide](https://platform.openai.com/docs/guides/embeddings) explains why repeated input tokens are not free. Preserve source IDs and offsets so a later stage can recognize neighboring passages. Do not deduplicate solely because two chunks share a few words: they may contain distinct steps or evidence.

## Check recall and repeated context

Use a synthetic, read-only sign-in ticket whose answer genuinely crosses a proposed split. Record whether the expected source evidence appears in the candidate set before and after the overlap change. Also inspect whether the top results now repeat the same sentence, whether two separate facts remain represented, and how much extra text enters the prompt. The checkable outcome is a boundary-dependent answer that is retrievable without letting copies crowd out other relevant evidence. If recall does not improve, remove the overlap and revisit the boundary or extraction instead.

After retrieval, collapse only hits that refer to the same source span or are demonstrably duplicates, while retaining distinct neighboring passages when both add evidence. If your store exposes offsets, compare those; otherwise compare normalized content carefully and keep citation identity intact. Deduplication is not permission to discard the only passage that contains a condition. A human should be able to follow the citation back to the dated product guide before confirming a consequential account change. Keep overlap, chunk size, retrieval candidate count, and reranking as separate controls: tuning one at a time makes the result explainable.

## Key takeaways
- Use overlap when evaluation shows a meaningful fact is lost at a boundary.
- Strong structural boundaries may need no overlap; avoid fixed percentages as defaults.
- Measure recovered evidence and duplicated context, then remove needless copies.
