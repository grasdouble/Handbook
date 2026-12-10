A support assistant finds a useful sign-in guide, but it belongs to another locale or describes a retired product release. In this lesson, you will choose metadata that makes source, date, and access constraints enforceable before ranking begins.

## Store facts retrieval can use

Start with the questions your system must answer: which product, locale, audience, document type, and effective version is eligible for this request? A compact record might include `documentId`, `sourceUrl`, `locale`, `product`, `audience`, `version`, `effectiveAt`, and `visibility`. Keep fields consistent and controlled; an unreviewed string such as `internal-ish` is hard to filter reliably. Avoid storing large blobs or fields nobody will filter, sort, display, or retain by. Metadata should describe a source and its use, not duplicate its whole text.

The filter is a boundary, not a relevance score. For an internal support request, first require the internal audience, the requested locale, and the applicable sign-in product and effective date; only then should dense or lexical similarity rank eligible chunks. Apply equivalent access conditions to every retrieval branch, including both sides of a hybrid search. Filtering after results have been combined can expose an ineligible passage to later processing. The [Pinecone metadata-filter guide](https://docs.pinecone.io/guides/search/filter-by-metadata), [Qdrant filtering](https://qdrant.tech/documentation/concepts/filtering/), [Weaviate filters](https://weaviate.io/developers/weaviate/search/filters), and [pgvector](https://github.com/pgvector/pgvector) show different ways to express structured conditions alongside search.

Metadata is not proof that retrieved text is safe or authoritative. Keep the source URL, revision, and date with each chunk so a human can check its provenance. Never place passwords, API keys, or the contents of a real support ticket in metadata. Retrieved text can still contain hostile instructions; [OWASP's prompt-injection guidance](https://genai.owasp.org/llmrisk/llm01-prompt-injection/) makes clear that retrieval does not remove that risk.

## Test the filter contract

Create a read-only synthetic ticket in English about signing in. Put two sample guide revisions in a test collection: one currently effective internal guide and one retired or wrong-locale guide. The expected result is not a guessed score: it is that the ineligible guide is absent from the candidate set, even if its wording matches the question closely. Also test a request for the other locale and verify that the eligible source changes accordingly. This checks the filter contract independently of embedding quality.

Before adding a field, state which filter, display, ranking, or retention rule needs it and who owns its values. Set `publishedAt` or `effectiveAt` with an unambiguous date format and define what happens when the date is missing; do not silently treat an unknown version as current. Keep `topK` separate from metadata design: returning fewer candidates cannot repair a filter that admits the wrong audience. If a metadata schema changes, update the ingestion mapping and retrieval filters together, then verify old records are migrated or deliberately excluded. A small, stable contract is easier to audit than an expanding set of loosely defined tags.

## Key takeaways
- Filter access, locale, product, and effective version before ranking.
- Keep metadata compact, controlled, and traceable to a source revision.
- Test that an ineligible but textually similar guide never enters the candidate set.
