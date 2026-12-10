A sign-in question is hard to answer when chunking separates the heading “Recovery codes” from its steps, or detaches a table from the note that defines it. In this lesson, you will choose boundaries that preserve meaning before deciding how large each chunk may be.

## Choose boundaries from document structure

Treat chunking as a boundary decision, not a universal splitter setting. A Markdown product guide already has headings and lists; keep a section with its heading and do not cut a table away from its column labels. A transcript needs its speaker attached to the utterance. HTML often has sections and lists worth preserving. Only when structure is missing or a section is too long should a fallback split it further. The [LangChain Markdown header splitter](https://docs.langchain.com/oss/python/integrations/splitters/markdown_header_metadata_splitter) preserves heading hierarchy as metadata, and its [recursive splitter](https://docs.langchain.com/oss/python/integrations/splitters/recursive_text_splitter) tries larger separators before smaller ones. [LlamaIndex node parsers](https://docs.llamaindex.ai/en/stable/module_guides/loading/node_parsers/) provide format-aware alternatives.

For the support assistant, imagine a dated guide with sections for “Sign-in,” “Recovery codes,” and “Contact support.” Each chunk should carry its source revision and section path. Include the heading in the embedded text when the chunk would otherwise be ambiguous; metadata alone may help filtering and citation but may not be included in the embedding input. Preserve access scope too: never join a public paragraph and an internal-only instruction into one chunk. Cleaning occurs before this choice, while maximum size and overlap are separate decisions covered in their own lessons.
The [LlamaIndex node parser modules guide](https://docs.llamaindex.ai/en/stable/module_guides/loading/node_parsers/modules/) explains how parser modules carry parent context into child nodes.

```mermaid
flowchart LR
  A[Clean source] --> B{Recognize structure}
  B --> C[Keep section and heading]
  B --> D[Keep speaker and turn]
  B --> E[Fallback split]
  C --> F[Add source context]
  D --> F
  E --> F
  F --> G[Check size separately]
```
This diagram shows boundary selection first and size enforcement as a separate step.

## Inspect the resulting passages

Take a synthetic, read-only sign-in ticket and identify the exact guide section needed to answer it. Inspect the proposed chunks without looking at retrieval scores: can a reviewer tell what each passage is about, which guide and revision it came from, and where a table or instruction begins? Check that a heading does not become an orphan chunk and that a fallback split retains the source section path. The expected result is a set of independently understandable passages with their provenance intact, not a particular number of chunks.

If a chunk repeatedly needs its neighbor to make sense, revisit its boundary or add the necessary parent heading to the text. If one passage contains two unrelated answers, split at their real structural boundary rather than adding arbitrary overlap. The embedding guide notes that input tokens are billed and bounded, so copying large amounts of context into every chunk has a cost. Keep only the context needed to interpret the passage. Redact secrets and personal ticket details before sending text to an embedding service, and keep source citations separate from the model's authority to act. The assistant may retrieve a guide and draft an answer; a human still confirms any consequential account change.
The [OpenAI embeddings guide](https://platform.openai.com/docs/guides/embeddings) documents input limits and token billing for the embedding step.

## Key takeaways
- Preserve headings, tables, lists, and speaker turns before fallback splitting.
- Carry source, revision, section path, and access scope with each chunk.
- Evaluate whether each passage stands on its own before tuning its size.
