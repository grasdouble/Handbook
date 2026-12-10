The support assistant has dated sign-in guides, a read-only synthetic ticket, and a rule that a person confirms consequential account changes. Where should searchable vectors and document details live? This lesson explains what a vector database does, when it helps, and when an existing database or simpler search is enough.

## What the store contains

An embedding model turns each selected text chunk into a vector. A retrieval system needs to associate that vector with a stable record ID and useful metadata, such as document, language, date, and access scope. A vector database stores or indexes vectors and supports nearest-neighbor search; products commonly also keep payload fields and, depending on configuration, the text or a reference to it. The [OpenAI embeddings guide](https://platform.openai.com/docs/guides/embeddings) explains the vectors, while [Qdrant’s filtering guide](https://qdrant.tech/documentation/concepts/filtering/) illustrates why metadata is part of retrieval rather than decoration.

For the support assistant, the stored record should let the system retrieve the approved recovery passage, tell whether it is current, and retain its source. Storing only a vector without a reliable link to the document makes a result difficult to inspect. Updating or deleting a source also needs to update the searchable record; otherwise an expired instruction may remain a candidate.

## Choose the simplest fit

If the organization already operates PostgreSQL and the retrieval workload is modest, [pgvector](https://github.com/pgvector/pgvector) lets vectors live beside relational records. Normal SQL can keep the document ID, version, and other metadata together, and [PostgreSQL’s JSONB indexing documentation](https://www.postgresql.org/docs/current/datatype-json.html#JSON-INDEXING) describes indexing structured metadata. This can reduce the number of systems to operate, but it does not remove the need to measure retrieval quality or manage index and update behavior.

A dedicated vector service may make sense when vector search, filtering, write volume, or operational isolation needs its own capacity and workflows. Compare actual requirements rather than assuming any one product is best: [Qdrant](https://qdrant.tech/documentation/concepts/filtering/), [Weaviate](https://weaviate.io/developers/weaviate/search/filters), and [Pinecone](https://docs.pinecone.io/guides/index-data/indexing-overview) document different ways of handling retrieval and metadata. A small prototype can use an in-memory index; for a small collection of exact labels or ticket IDs, a relational or lexical index may be enough. A vector database is storage and search infrastructure, not a RAG system by itself.

## Keep filters and updates correct

Record metadata such as language and document date helps narrow candidates, but access control is a security boundary. Restrict results to records the current user is authorized to see before any content reaches the model; do not rely on a prompt asking the model to ignore restricted results. Test update and deletion paths as well as insertions: a revised recovery guide should replace or supersede the old version predictably, with provenance preserved for review.

The model should see only authorized, current passages and a read-only synthetic ticket when needed. It may explain the instructions, but a human confirms an account change. If embeddings must be recomputed after a model or source change, plan that ingestion work and check provider [rate limits](https://platform.openai.com/docs/guides/rate-limits); do not assume the database refreshes vectors automatically.

## Key takeaways

- A vector database stores or indexes vectors and supports similarity retrieval; it is not the whole RAG pipeline.
- Start with infrastructure you can operate if it meets filtering, update, and retrieval needs.
- Keep permissions, dates, source links, and deletion behavior correct before grounding answers.
