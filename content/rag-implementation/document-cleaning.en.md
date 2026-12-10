A dated sign-in guide looks clean until extraction repeats the page footer, duplicates a scanned paragraph, or turns a table into unreadable text. In this lesson, you will make cleaning a reviewable ingestion step that removes extraction noise without erasing support guidance.

## Clean conservatively before splitting

Start by preserving the original file, source URL, revision, effective date, and extraction output. Inspect representative pages before writing cleanup rules: a repeated line might be a footer, but it might also be a warning that matters. Remove only patterns you can identify reliably, such as a known page number in a known layout; normalize whitespace and encoding without changing wording. Keep tables, headings, lists, and page or section references when they carry meaning. Cleaning and chunking are separate: first produce a faithful cleaned representation, then decide where to split it.

A parser that retains typed elements can help. [Unstructured partitioning](https://docs.unstructured.io/open-source/core-functionality/partitioning) exposes document elements; [PyMuPDF text blocks](https://pymupdf.readthedocs.io/en/latest/recipes-text.html) provide block-level extraction that can support layout-aware review. A scanned PDF may need OCR before cleanup; [OCRmyPDF's introduction](https://ocrmypdf.readthedocs.io/en/latest/introduction.html) explains how it adds a searchable text layer. Compare OCR output against the source rather than assuming recognition is correct. If cleanup could change a date, account condition, or table relationship, flag the document for human review instead of silently repairing it.

Keep cleanup deterministic where practical and version the rules with the index generation. Avoid using an LLM to rewrite authoritative product instructions: generated paraphrases can lose a condition and are harder to audit. If a team evaluates an assisted cleanup for an irregular document family, retain the original, record what changed, and require review before that text becomes searchable. Never remove the date or version simply because it looks like boilerplate; the assistant needs to distinguish current guidance from an older copy.

## Compare cleaned text with its source

Use a read-only synthetic support ticket and a test copy of a dated sign-in guide. Check the extracted text against the relevant page: are the recovery steps, their order, and any table labels intact? Are repeated headers removed only where they are genuinely layout noise? Can each cleaned passage still be traced to its source page and revision? These checks are more useful than judging cleanliness by how short the text became. Keep a small before-and-after sample with each rule change so another maintainer can review the transformation.

If the output loses meaningful content, revise the extraction or rule before indexing; do not rely on embeddings or retrieval filters to repair it downstream. If OCR confidence is poor or a layout cannot be interpreted safely, quarantine that source for manual correction. The embedding stage may transmit the cleaned text to a provider, so redact secrets and personal ticket details before indexing. Keep support examples synthetic and read-only; a retrieved guide can inform a draft answer, but a person confirms any consequential account change. The goal is faithful, traceable text that is easier to search, not a rewritten source.

## Key takeaways
- Preserve the original and its date; clean only noise you can identify reliably.
- Review OCR, tables, and consequential text against the source before indexing.
- Keep cleaning rules versioned and separate from chunking decisions.
