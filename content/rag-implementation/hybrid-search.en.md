Dense search understands a paraphrase but may miss an exact sign-in error code such as `AUTH-17` in a synthetic support ticket. In this lesson, you will add keyword retrieval only when evaluation shows an exact-match gap that vector search and source cleanup do not explain.

## Diagnose before combining signals

First inspect the failed query, the dated guide, its cleaned text, metadata filters, and aliases. A missing code in the indexed passage cannot be recovered by changing the ranking method. If the code exists but dense search still misses it, lexical retrieval can complement semantic similarity: BM25 is useful for identifiers, rare terms, and exact wording, while dense search can match a paraphrase. See [BM25 similarity](https://www.elastic.co/guide/en/elasticsearch/reference/current/index-modules-similarity.html), [Pinecone hybrid search](https://docs.pinecone.io/guides/search/hybrid-search), and [Weaviate hybrid search](https://docs.weaviate.io/weaviate/search/hybrid).

Apply the same locale, product, date, and access filters to both retrieval branches before combining results. Do not send an internal passage into fusion and expect a later step to make that safe. Dense and lexical scores often use different scales, so averaging raw scores implies comparability they may not have. Reciprocal rank fusion (RRF) instead combines rank positions: for each candidate, add a contribution based on its position in each list, using a rank constant consistently chosen for the implementation. This avoids direct score-scale comparisons, but it does not guarantee that the merged list is correct. Keep source identity to merge duplicate appearances of the same chunk.
The [RRF reference](https://www.elastic.co/guide/en/elasticsearch/reference/current/rrf.html) describes rank fusion. Apply access conditions with the [Pinecone metadata filters](https://docs.pinecone.io/guides/search/filter-by-metadata) or [Weaviate filters](https://docs.weaviate.io/weaviate/search/filters) supported by your chosen store.

```mermaid
flowchart LR
  A[Support query] --> B[Dense retrieval]
  A --> C[BM25 retrieval]
  B --> D[RRF rank fusion]
  C --> D
  D --> E[Candidate list]
  E --> F[Optional reranking]
```
This flow keeps candidate generation and later reranking as distinct stages.

## Evaluate the exact-match gap

Use read-only synthetic tickets for two query types: one that asks naturally about a sign-in procedure and one that includes a known code from the dated guide. Compare dense-only results with the fused candidates. Check whether each expected source passage enters the candidate list, whether the same access filter applies to both branches, and whether fusion avoids crowding the list with duplicate chunks. Do not claim an improvement from one example; use a small representative set and inspect misses as well as successes.

Choose candidate counts and any RRF settings from observed recall, latency, and downstream context budget, rather than copying a fixed `topK`. A broader list can help expose relevant passages but costs time and may increase later reranking work. If the correct guide never appears in either branch, repair extraction, indexing, metadata, or query aliases first. If it appears but falls too low, consider fusion or the separate reranking stage. Preserve filters before fusion, deduplicate by chunk identity rather than similar-looking text alone, and keep the final list small enough to review. A human confirms consequential changes; the retrieval result is evidence, not authorization.

## Key takeaways
- Add keyword retrieval for demonstrated exact-match misses, not by default.
- Apply equivalent access filters before fusion and combine ranks rather than incomparable raw scores.
- Tune candidate depth from evaluation; fusion cannot retrieve content absent from both branches.
