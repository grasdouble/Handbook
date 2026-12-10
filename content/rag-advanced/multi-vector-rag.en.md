Use multiple representations only when tests show that ordinary retrieval repeatedly misses a narrow, useful passage because the query and document express the same idea differently. This lesson follows a read-only support assistant searching dated sign-in guides, and separates two designs often grouped under “multi-vector RAG.”

## Distinguish the two designs

Late-interaction retrieval, exemplified by [ColBERT](https://github.com/stanford-futuredata/ColBERT), retains token-level vectors for a passage and matches query and passage representations at a finer granularity than one pooled vector. It can help preserve exact local matches, but requires more storage and a specialized scoring and serving path. [ColBERTv2](https://aclanthology.org/2022.naacl-main.272/) reports a 6–10x reduction in space footprint relative to its predecessor; that is a paper-specific comparison, not a promise that every deployment is small or fast. The [Qdrant ColBERT guide](https://qdrant.tech/documentation/fastembed/fastembed-colbert/) discusses using late interaction after an initial shortlist.

Application-level multi-representation indexing is different: index several child representations for one parent, such as the original passage, a short summary, or synthetic questions. A query may match a child even when it misses the passage embedding. This may improve candidate coverage for wording gaps, but extra representations can also add misleading matches. They are retrieval aids, not evidence: fetch and show the dated source passage before generating an answer.

```mermaid
flowchart LR
    A[Source document] --> B[Split into passages]
    B --> C[Passage vector]
    B --> D[Summary vector]
    B --> E[Question vector]
    C --> F[Search representations]
    D --> F
    E --> F
    F --> G[Group hits by parent]
    G --> H[Fetch source passages]
    H --> I[Rank evidence]
```
The diagram shows the parent-child route for application-level indexing.

## Preserve the source and evaluate the tradeoff

Each child hit needs a stable parent ID, representation type, and source location. Merge duplicate parent hits, but do not assume that the strongest child hit makes the whole parent relevant. Fetch the exact source passage (and only enough nearby context to interpret it), then rerank that evidence for the support question. For example, a synthetic ticket saying “login hangs after SSO” may match a generated question about “federated sign-in”; the assistant must answer from the actual dated guide, not from the generated question.

Compare against a single-vector baseline on the same labeled queries. Look for an increase in relevant passages retrieved and in supported answers, while tracking latency, storage, duplicate parents, and child hits discarded during grouping. [Qdrant multivectors](https://qdrant.tech/documentation/concepts/vectors/#multivectors) and [Vespa embedding documentation](https://docs.vespa.ai/en/embedding.html) describe storage and serving considerations. If fixing chunk boundaries, metadata filters, hybrid retrieval, or reranking solves the miss, prefer those simpler changes. Add multiple representations only when the measured coverage improvement is useful enough to justify indexing and review costs. Keep search read-only; a human confirms consequential changes.

## Key takeaways

- Token-level late interaction and multiple child representations are different designs with different costs.
- Parent IDs must lead back to source passages; generated summaries or questions are not evidence.
- Adopt added vectors only when representative tests show a useful gain over simpler retrieval.
