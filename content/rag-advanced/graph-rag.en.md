Use a graph only when support questions repeatedly require following explicit relationships that ordinary retrieval misses. This lesson uses a synthetic sign-in ticket and dated product documents to show what graph retrieval can add, and what it costs to maintain.

## Recognize a relationship problem

Suppose the ticket says that sign-in hangs after SSO. A single-document question such as “Which dated guide covers this symptom?” is normally a chunk retrieval problem. A multi-hop question such as “Which guide covers the symptom, and which approved procedure applies to that guide’s product version?” may require linking a ticket symptom to a guide and the guide to a version-specific procedure. A graph can make those explicit connections searchable; it cannot make an unverified relationship true.

Start with a labeled evaluation set. Check that the missing answer is actually due to a relationship that spans sources, rather than a bad chunk, missing metadata filter, stale document, or ranking error. [Microsoft GraphRAG](https://microsoft.github.io/graphrag/) describes entity and relationship extraction, community structures, and query-time graph use. Those stages are additional machinery; a graph is not a general upgrade to vector search.

## Retrieve paths and their source evidence

Model only relationships your documents support, such as a guide covering a symptom or applying to a named product version. Keep stable entity identifiers, source document IDs, dates, and the exact passage behind each extracted edge. Restrict which edge types and how many hops a query can follow, then rank the resulting source passages against the question. Return passages and citations, not a path treated as unquestionable fact. If an edge or source is missing, the assistant should say it cannot establish the connection.

```mermaid
flowchart TD
  A[Support question] --> B[Identify entities]
  B --> C[Follow approved graph edges]
  C --> D[Fetch source passages]
  D --> E[Rank evidence]
  E --> F[Answer with citations]
  F --> G[Human confirms consequential action]
```
The flow below shows a bounded lookup from a ticket to cited document evidence.

For implementation references, [LlamaIndex PropertyGraphIndex](https://docs.llamaindex.ai/en/stable/module_guides/indexing/lpg_index_guide/) documents graph extractors and retrievers, while [Neo4j GraphRAG](https://neo4j.com/docs/neo4j-graphrag-python/current/) covers graph-based retrieval components. Validate extracted relations against a schema and retain provenance so a reviewer can check every edge against its source. Use synthetic tickets and a read-only document store; the assistant should not alter accounts or sign-in settings.

## Compare evidence with maintenance cost

Graph ingestion introduces entity resolution, relation extraction, duplicate handling, permissions, and re-indexing when documents change. Stale edges can be more misleading than a missed result. Measure the same retrieval and answer outcomes on the same queries with and without graph expansion; also record latency and how often the answer uses graph-sourced passages. Do not infer a quality gain merely because traversal returned more nodes.

Keep ordinary search for single-hop questions and use bounded graph traversal only for query types where labeled tests show a repeatable improvement. If graph evidence does not recover relevant, cited passages—or the maintenance and latency costs outweigh the benefit—fix chunking, metadata, or ranking instead. An authorized human must confirm any consequential support action.

## Key takeaways

- Graph retrieval helps when a question needs documented links across sources, not just more chunks.
- Preserve provenance, constrain traversal, and test evidence quality against a non-graph baseline.
- Keep the support assistant read-only and leave consequential changes to a human.
