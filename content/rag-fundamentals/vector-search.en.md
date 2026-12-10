A staff member asks, “I can’t sign in after changing phones.” The current recovery page uses different wording, and a collection has too many pages to scan one by one. This lesson explains how vector search finds semantically related passages, what an index does, and when lexical search or a hybrid approach is a better fit.

## From query to candidate passages

An embedding model converts a question and document chunks into vectors. A similarity metric then ranks candidate vectors by distance or direction. This can find “recover account after replacing a phone” for “I lost access after changing phones,” even without matching every word. The [OpenAI embeddings guide](https://platform.openai.com/docs/guides/embeddings) introduces vector representations, and [OpenSearch’s overview](https://docs.opensearch.org/latest/vector-search/getting-started/vector-search-basics/) explains their use in semantic search.

A vector **index** is a data structure that helps search a collection without comparing every vector in a simple full scan. Approximate nearest-neighbor (ANN) methods trade some exactness for faster candidate search; the result still needs inspection. [FAISS](https://faiss.ai/) provides libraries for building and searching vector indexes. An index finds candidates; it does not decide whether a policy is authoritative or the answer is safe.

```mermaid
flowchart LR
    A[Question text] --> B[Embed query]
    B --> C[Apply access and date filters]
    C --> D[Search allowed vectors with chosen metric]
    D --> E[Rank nearest passages]
    E --> F[Inspect source and provenance]
    F --> G[Grounded answer or human review]
```
This shows a retrieval request from query embedding through evidence review; filters must restrict which passages the user may retrieve.

Systems can implement filters and ANN optimizations in different orders, but access scope must be enforced as part of retrieval, not treated as an optional afterthought. For the internal sign-in assistant, restrict the search to allowed, current help pages before the model sees any candidates. Keep the synthetic ticket read-only and ask a human to confirm consequential account changes.

## Vector search is not the whole RAG system

Retrieval-augmented generation (RAG) uses search to select passages before a model writes an answer. Chunk boundaries, document dates, source labels, and permissions all affect what gets returned. A semantically close passage can still be outdated, incomplete, or about changing a phone-directory entry rather than recovering sign-in access. Preserve provenance and check that retrieved text actually supports the response. If it does not, the assistant should ask a clarifying question or say the available documents do not answer.

## When to prefer lexical search

Vector search is useful when wording varies but intent stays similar. For exact ticket IDs (`SUP-2048`), policy codes, quoted phrases, or version strings, lexical search can be more reliable because the literal token matters. Hybrid retrieval can combine exact matches and semantic candidates. For a small, stable collection, basic keyword search may be sufficient and easier to inspect; choose a vector index when paraphrase recall is a real need, not simply because the corpus contains text.

Check a representative set of questions: paraphrases, exact identifiers, and ambiguous requests. Confirm the expected dated source appears and restricted or stale pages do not. Similarity ranks candidates; it does not establish truth, permission, or completeness.

## Key takeaways

- Vector search ranks passages by similarity; an index helps find candidates efficiently.
- Enforce access and freshness filters as part of retrieval, then inspect provenance.
- Use lexical search for exact tokens and consider hybrid search when both kinds of match matter.
