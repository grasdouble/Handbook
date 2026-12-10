An internal support assistant is asked how to sign in after a phone replacement. The policy changed last week, and the answer needs a source; training the model again is not the first choice. This lesson helps decide when retrieval-augmented generation (RAG) earns its extra moving parts and when a prompt or another approach is enough.

## Give changing knowledge a source

RAG retrieves passages from a controlled collection and puts them in the model’s context for one answer. The source can be updated independently of the model, which is why the [original RAG paper](https://arxiv.org/abs/2005.11401) describes retrieval as external knowledge. For the sign-in question, the assistant can search the current, dated recovery guide rather than rely on what the model may have learned during training.

This distinction matters for private or frequently revised material: internal procedures, support documentation, product notes, or policies. The model’s general language ability helps explain a passage, but it is not a live connection to the company’s handbook. A retrieved page gives a reviewer concrete details—the title, version, effective date, and passage used—rather than a merely plausible answer. Even with a source, an LLM can omit or misread details; see [LLM limitations](/en/llm-evaluation-limits/llm-limitations/).

## Choose it for evidence, not as a cure-all

RAG is a good candidate when a large or changing document set contains the answer, when users need citations, or when access must follow document permissions. It works only if ingestion and retrieval preserve the right content. For example, an assistant should retrieve the current recovery guide for an allowed user, not an expired page or another team’s restricted material. Keep the synthetic ticket read-only and have a human confirm any account action; finding instructions is not authorization to carry them out.

Retrieval is not automatically more accurate than a short prompt. A wrong, stale, incomplete, or unauthorized passage can steer the model badly, and the model can still overstate what it says. Keep provenance, verify that the index reflects the current source revision, and inspect the retrieved passage. If no approved passage answers, say that the collection does not establish an answer; a failed search does not prove the underlying claim false. Do not fill the gap with unsupported model memory.

## Compare the simpler alternatives

If the assistant needs only a few stable facts, put them in a prompt or a small curated lookup table. That avoids indexing machinery and makes the full context easy to review. If the main goal is a consistent style, response format, or task behavior, [fine-tuning](https://platform.openai.com/docs/guides/fine-tuning) may be relevant; it does not make changing private facts reliably available at answer time. A longer context can help when a person has already selected a small, known set of documents to compare in full; that narrower choice is the focus of *Long context vs RAG*.

These approaches can coexist. A system can retrieve evidence and then ask a model to summarize it, or use a tuned model with retrieved current facts. Choose the simplest option that meets the need for freshness, source visibility, access control, and review. Do not add a vector database just because the term “RAG” is popular.

## A practical decision

For a sign-in question whose current answer lives somewhere in many dated guides, retrieval is useful because it finds and exposes the relevant source. For five stable help answers, a curated prompt is simpler. For a consequential change, neither option replaces human confirmation. Start with a few representative questions, inspect the retrieved passages, and check whether the final response makes only claims those passages support.

## Key takeaways

- Use RAG when answers need changing, private, or verifiable documents; check the retrieved source version.
- Prefer a curated prompt for a small, stable set of facts; use tuning for behavior, not freshness.
- Retrieval provides evidence, not truth or permission; when no approved passage supports an answer, say so instead of guessing.
