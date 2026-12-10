Help an internal support assistant return a short, useful set of dated sign-in documents instead of flooding its answer with irrelevant passages. This lesson defines retrieval precision@k, explains its denominator, and shows how to improve ranking without confusing relevance with answer faithfulness.

## Define precision at a cutoff

Retrieval precision@k is the number of relevant results among the first *k* returned items divided by *k*, when the result list contains *k* items. If the top five contain two passages relevant to a synthetic ticket about SSO sign-in delays, precision@5 = 2/5 = 0.40. The denominator is the number of returned positions, not the number of relevant passages in the corpus. If fewer than *k* results are returned, state how your evaluation handles the unfilled positions and keep that policy consistent.

Choose the judged unit before scoring: chunks, documents, or another defined item. Mark relevance against the ticket and the applicable support question, not simply whether a result mentions “login.” Report the cutoff and average per-query scores when comparing a varied set of questions. Do not call a ranking-sensitive metric such as [Ragas context precision](https://docs.ragas.io/en/stable/concepts/metrics/available_metrics/context_precision/) interchangeable with plain precision@k: its scoring also considers the order of relevant items.

## Improve the candidate list

First constrain retrieval to the documents the staff member is allowed to see, the correct language, and relevant document types. [Pinecone metadata filters](https://docs.pinecone.io/guides/search/filter-by-metadata) explain how query-time filters narrow the searchable set. Filtering prevents unrelated content from competing, but does not by itself establish that the remaining passages are relevant or current.

When staff use exact error codes or product terms that differ from the wording in guides, combine lexical and semantic retrieval. [Azure hybrid search](https://learn.microsoft.com/en-us/azure/search/hybrid-search-overview) merges full-text and vector results using reciprocal rank fusion. Then rerank a bounded shortlist if evaluation shows that it moves relevant dated passages above distractors; the [Azure semantic ranker](https://learn.microsoft.com/en-us/azure/search/semantic-search-overview) documents this second-stage pattern. Deduplicate overlapping chunks and ensure the result points to the source passage, not only a score or generated summary.

## Inspect errors before expanding context

Review false positives and false negatives by query family, language, and document age. If a stale guide repeatedly appears above the current approved guide, examine version metadata and ranking labels. If the relevant passage never enters the candidate set, that is primarily a recall problem; increasing the final context size may just add noise. The [TruLens RAG triad](https://www.trulens.org/getting_started/core_concepts/rag_triad/) distinguishes context relevance from groundedness, which helps separate a weak result list from an answer that ignores useful evidence.

Precision is a retrieval property, not proof that generated claims are supported. After retrieval, check faithfulness against the exact passages shown to the model. Keep the assistant read-only: it may present an approved guide, while an authorized person confirms any consequential account change. Set target values from representative labeled queries rather than treating an example threshold as universal.

## Key takeaways

- Precision@k divides relevant returned items by the k returned positions; recall uses a different denominator.
- Filter, retrieve, and rerank against the right source and version; do not inflate context to hide poor ranking.
- Evaluate answer faithfulness separately from retrieval relevance.
