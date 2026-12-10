The sign-in recovery answer is somewhere in a set of dated help pages. Should the assistant load every page into one large prompt, search for a few passages, or combine both? This lesson compares long context with retrieval-augmented generation (RAG), explains when each is useful, and keeps the model’s context limits in view.

## More capacity is not the same as selection

The [context window](/en/llm-fundamentals/context-window/) sets how much input a request can hold. A long-context model can accept more material, which helps when a person has already selected a small, bounded set of documents and wants the model to compare or summarize them in full. [Anthropic’s model overview](https://docs.anthropic.com/en/docs/about-claude/models/overview) and [Google’s Gemini long-context guide](https://ai.google.dev/gemini-api/docs/long-context) describe such capabilities. The window remains finite, and a larger one does not choose which source is current, relevant, or permitted.

If the recovery answer is one paragraph among many files, sending everything asks the model to select evidence as well as reason over it. The prompt may omit relevant material, exceed the available window, or contain older pages alongside the current one. More context is useful capacity, not a search index or a freshness policy.

## What retrieval changes

RAG searches a document collection before generation and adds selected passages to the prompt, ideally with source and version details. The [OpenAI Retrieval guide](https://platform.openai.com/docs/guides/retrieval) describes retrieving files and relevant chunks. This approach is useful when the relevant passage is not known in advance, the collection changes, or the system must inspect provenance and apply access rules. It narrows what the model reads, but its results can still be stale, irrelevant, incomplete, or unauthorized if ingestion and filters are poor.

For the internal assistant, retrieval can locate the current approved sign-in guide and a read-only synthetic ticket. The model should explain only what those sources support; a human confirms consequential account changes. If no retrieved passage answers the question, it should say so instead of filling the gap with a guess.

## When full documents or a hybrid help

Long context is a sensible choice when a person or earlier workflow has already selected a bounded set of relevant documents and the task depends on reading all of each one—for example, comparing two versions of a sign-in policy. Retrieval is usually a better first step when the corpus is broad and the answer is sparse. A hybrid can retrieve a small candidate set, then let the model inspect the full selected documents. This keeps the selection inspectable while retaining full-document reasoning where it is useful.

Prompt caching can reduce repeated processing for unchanged prompt prefixes; it does not decide which documents belong in a request. See the [OpenAI prompt-caching guide](https://platform.openai.com/docs/guides/prompt-caching) and [Anthropic’s caching guide](https://docs.anthropic.com/en/docs/build-with-claude/prompt-caching) for their respective behavior. Caching is an optimization, not a replacement for retrieval, freshness checks, or context limits.

## Make the choice with a small test

Compare the methods on representative sign-in questions. Full-context reading fits when the relevant documents are already known, bounded, and need to be read completely, such as comparing two policy versions. Retrieval fits when the assistant must discover which evidence matters in a broad collection. Check whether the right dated source is included, whether an older policy distracts the answer, and whether the final response stays within its evidence. Measure time and cost too; neither method is always cheaper or more accurate.

## Key takeaways

- A long context window holds more input but does not select relevant or current evidence.
- RAG searches first; full-context reading helps when the relevant document set is already bounded.
- A hybrid can retrieve candidates then read selected documents fully; verify evidence and respect the window either way.
