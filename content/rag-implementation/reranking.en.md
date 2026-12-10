A synthetic sign-in ticket has its answer in the retrieved shortlist, but another passage ranks above it. In this lesson, you will decide whether a reranker can improve ordering—and recognize when the first retrieval stage must be fixed instead.

## Confirm that the answer is already a candidate

Reranking scores a query against passages already retrieved and changes their order. It cannot restore a guide or chunk that is absent from the candidate set. Start with a small, labeled set of read-only synthetic support questions and the expected dated source passage for each. Inspect the first-stage candidates before reranking. If the expected passage is missing, investigate cleaning, indexing, metadata filters, aliases, chunk boundaries, or the dense and lexical retrievers. Expanding the candidate pool may help only if the passage exists in the index and can be retrieved; a second-stage model is not a recovery mechanism for missing evidence.

If the correct passage is present but consistently ranks below the context limit, compare the original ordering with reranked ordering on the same questions. Measure a ranking metric such as reciprocal rank or precision in the positions actually passed to the assistant, and also review citations and irrelevant context. Keep recall at the candidate-generation stage visible separately: a reranker can reorder only what it receives. Add the second pass only when its measured improvement is worth the extra latency, cost, and operational dependency.

## Choose a bounded, appropriate scorer

A hosted service such as the [Cohere rerank API](https://docs.cohere.com/reference/rerank) compares query and candidate text; review its request limits and your data-handling terms before sending internal passages. [Cohere's enterprise data commitments](https://cohere.com/enterprise-data-commitments) are relevant to that review. A local [Sentence Transformers retrieve-and-rerank pipeline](https://www.sbert.net/examples/sentence_transformer/applications/retrieve_rerank/README.html) uses a fast first-stage retriever and a CrossEncoder on a shortlist, trading additional local compute for more control. Neither choice makes an unbounded candidate list sensible; choose its size from measured candidate recall, latency, memory, and budget rather than a copied constant. [Azure semantic ranker](https://learn.microsoft.com/en-us/azure/search/semantic-search-overview) documents a service-specific limit, which is not a general recommendation.
The [CrossEncoder documentation](https://www.sbert.net/examples/cross_encoder/applications/README.html) explains pairwise scoring and its scaling trade-off.

For a checkable exercise, compare first-stage and reranked lists for the same synthetic sign-in questions. Confirm that every case where the expected passage was initially absent remains classified as a retrieval miss, even if another passage gets a high reranker score. For cases where the passage was present, check whether it moves into the usable context and whether the citation still points to the dated guide. The result should support a clear decision to keep, tune, or remove the extra stage. A retrieved guide can help draft a response; a human still confirms consequential account changes.
The [LlamaIndex postprocessor guide](https://docs.llamaindex.ai/en/stable/module_guides/querying/node_postprocessors/) places reranking after retrieval, and its [retrieval evaluation guide](https://developers.llamaindex.ai/python/examples/evaluation/retrieval/retriever_eval/) describes ranking measures.

## Key takeaways
- Rerank only when relevant evidence is already among first-stage candidates but poorly ordered.
- Evaluate candidate recall separately from top-position ranking quality.
- Bound the shortlist and weigh quality against latency, cost, and data handling.
