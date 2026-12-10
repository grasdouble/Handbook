Help an internal support assistant find the relevant, dated sign-in guidance before it answers a staff member’s question. This lesson defines retrieval recall@k precisely and shows how to diagnose missing evidence without mistaking recall for answer faithfulness.

## Define recall and its denominator

For one query, retrieval recall@k is the number of relevant items in the top *k* results divided by the total number of relevant items for that query in the labeled corpus. The denominator is the complete set of relevant items, not the number returned. If four passages are labeled relevant to a synthetic ticket about an SSO sign-in delay and two appear in the top five, recall@5 = 2/4 = 0.50. With only two relevant passages in the corpus, the same result list would have recall@5 = 2/2 = 1.0. State whether the judged unit is a chunk or a document, since finding a document does not guarantee that the needed passage was retrieved. If no items are relevant, recall is undefined; report those queries separately and assess the assistant’s abstention behavior.

Create labels for representative support questions and record which approved document versions apply. Average recall per query when comparing questions with different numbers of relevant items; report the cutoff, judged unit, and query slices. The [Ragas context recall metric](https://docs.ragas.io/en/stable/concepts/metrics/available_metrics/context_recall/) compares retrieved context with reference information, while [DeepEval contextual recall](https://docs.confident-ai.com/docs/metrics-contextual-recall) can bring a related check into tests. Read each tool’s definition before comparing scores, because implementations can use different reference units.

## Find where evidence goes missing

If the right dated guide is absent, inspect the document pipeline before increasing prompt size. [Azure chunking guidance](https://learn.microsoft.com/en-us/azure/search/vector-search-how-to-chunk-documents) covers fixed-size chunks with overlap and document-aware segmentation. Keep a procedure together when its steps depend on each other, and preserve useful headings and version metadata. A chunk that mixes unrelated topics or splits a short procedure can make relevant evidence difficult to retrieve.

Next check whether queries rely on exact error codes, names, or dates. [Azure hybrid search](https://learn.microsoft.com/en-us/azure/search/hybrid-search-overview) combines lexical and vector signals, which can recover exact terms and conceptual matches in different ways. If approximate nearest-neighbor search is used, compare its results with a suitable exact-search or higher-recall configuration on a small labeled slice. [Elasticsearch kNN](https://www.elastic.co/guide/en/elasticsearch/reference/current/knn-search.html) and [OpenSearch HNSW settings](https://docs.opensearch.org/latest/vector-search/settings/) document relevant accuracy and latency controls; tuning depends on the index and workload.

## Keep retrieval and generation separate

Break recall down by language, document age, metadata filter, and question type. Compare document-level and chunk-level results, and inspect missed reference IDs. Finding the right guide but not the applicable paragraph is a chunk-level miss. Finding all labeled passages does not ensure the answer will use them faithfully, so review generated claims against the actual retrieved context separately.

Use a synthetic, read-only sign-in ticket for repeatable evaluation. The assistant can surface the approved guide and identify uncertainty; an authorized human confirms any consequential account or configuration change. Set release criteria using your own labeled cases and latency needs instead of copying example target numbers.

## Key takeaways

- Recall@k divides relevant items found in the top k by all relevant items for the query.
- Fix chunking, filters, lexical matching, or ANN settings when labeled evidence is missing.
- High retrieval recall does not prove that the generated answer is faithful.
