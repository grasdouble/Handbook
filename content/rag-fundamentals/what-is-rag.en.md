When a staff member asks, “I changed phones; how do I sign in?”, a support assistant needs the current recovery instructions, not a confident guess from old training data. This lesson explains what retrieval-augmented generation (RAG) does, how a simple request flows, and when it is a better fit than changing the model.

## The retrieval-then-generation idea

RAG combines two steps. **Retrieval** searches an external collection for passages relevant to a question. **Generation** gives those passages to a language model, which uses them to compose a response. The original [RAG paper](https://arxiv.org/abs/2005.11401) describes this pairing of a generator with retrieved knowledge; in a product, the collection might be dated help pages or approved internal procedures.

Imagine an internal support assistant with access to published sign-in guides and a read-only synthetic ticket. A staff member asks how to recover access after replacing a phone. The system retrieves the current multi-factor recovery page, includes its title, date, and source in the prompt, then asks the model to explain the documented steps. A human must confirm any consequential account change; retrieval and generation do not perform it.

## What happens before an answer

Documents are prepared for search, often by splitting long pages into smaller passages called **chunks** and attaching metadata such as product, language, date, or access scope. With semantic search, an [embedding](https://platform.openai.com/docs/guides/embeddings) represents each passage as a vector; the question is embedded in the same way, and a search system finds nearby candidates. Other retrieval methods can use exact terms. The model receives only selected passages, rather than automatically absorbing every document.

The retrieved text is evidence to inspect, not a guarantee of truth. If the index still contains last year’s recovery page, if the user lacks permission, or if the relevant paragraph was split away from its qualification, an answer may be wrong. Keep provenance and dates with results, apply access rules during retrieval, and let the assistant say the supplied material does not answer the question.

## What RAG is not

RAG does not retrain the model or permanently teach it a new fact. Updating the source and making the index reflect that update changes what can be retrieved; it does not change the model’s parameters. If a team wants a more consistent tone or output format, [fine-tuning](https://platform.openai.com/docs/guides/fine-tuning) may address that behavior, but it is not a substitute for finding today’s policy. A small, stable set of facts can simply be placed in a carefully maintained prompt instead.

RAG also does not remove hallucinations. The model can misunderstand sound evidence, and a plausible answer can exceed what its passages support. For sign-in instructions, cite the dated page and ask a human to confirm consequential changes rather than letting an answer trigger them.

## When it fits

Use RAG when answers depend on controlled documents that change, are private, or need a source readers can verify. It is especially useful when the relevant fact is one passage among many and cannot be named in advance. Skip a retrieval service for a handful of short, stable facts that fit clearly in a prompt. In either case, check that the source is current, the user is allowed to see it, and the answer stays within its evidence.

## Key takeaways

- RAG retrieves passages first, then gives them to a model for an answer.
- It supplies context at answer time; it does not update model training.
- Retrieval improves access to evidence, not the evidence’s accuracy or the model’s judgment.
