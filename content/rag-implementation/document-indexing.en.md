Your support assistant should answer sign-in questions from dated product guides, not from stale copies left in its index. In this lesson, you will make an indexing update reproducible: recognize unchanged source content, write a changed version safely, and keep enough lineage to explain a result.

## Version the content you actually index

Treat a document revision as an input to a pipeline, not as a row to overwrite blindly. Extract and conservatively normalize its text, then hash that representation together with any processing version that can change the output. If both are unchanged, reuse the existing index; an edit to a title, extraction rule, or chunking policy may still require a new generation even when the original file is the same. OpenAI's [embeddings guide](https://platform.openai.com/docs/guides/embeddings) explains input limits and token billing, while its [rate-limit guide](https://platform.openai.com/docs/guides/rate-limits) helps plan bounded batches rather than unrestrained fan-out.

Keep source identity separate from revision identity. A stable document ID tells you which guide this is; a revision hash tells you which content produced the vectors. A chunk ID should be stable within that revision and retain its source, section or page, and content hash. Avoid putting credentials, private ticket details, or other sensitive material in searchable metadata. Record the source URL and its effective date so a support answer can be traced to the dated guide it used.

The safe update sequence is: prepare the new generation, embed and write its chunks, confirm every write succeeded, then make that generation active and retire the previous one. If your store has no atomic switch, use a version filter or a staged manifest so a partial update is not presented as complete. Do not delete the old chunks before the replacement is ready; a failed batch should not leave support with an empty index.

```mermaid
flowchart LR
  A[Source revision] --> B[Normalize and hash]
  B --> C{Content changed?}
  C -- No --> D[Keep active index]
  C -- Yes --> E[Split and embed]
  E --> F[Write new generation]
  F --> G[Activate and retire old]
```
This flow separates change detection from publishing a completed index generation.

## Verify an update with a synthetic ticket

Use a read-only synthetic sign-in ticket asking which dated guide applies to a recovery issue. First check that reprocessing an unchanged guide produces no unnecessary embedding work. Then change one harmless sentence or the effective date in your test copy and verify that the new generation contains the revised content, carries the new revision hash, and no longer returns the superseded chunk as current. Keep the prior version available for rollback or audit according to your retention rules.

The [Qdrant points guide](https://qdrant.tech/documentation/manage-data/points/) describes explicit point IDs, and [Pinecone upsert guidance](https://docs.pinecone.io/guides/index-data/upsert-data) describes updating records by ID. Those mechanics do not replace version lifecycle design: stable IDs, stale-chunk cleanup, and a clear activation boundary are still your responsibility. A useful check is to compare the expected chunk IDs for a document revision with the stored IDs, including chunks removed by an edit. If a guide shrinks, the old trailing chunk must not survive merely because the new version has fewer chunks.

## Key takeaways
- Hash normalized content and processing inputs to detect real index changes.
- Publish a complete new generation before retiring the old one.
- Keep source dates and revision lineage so retrieved guidance is traceable.
