A support search returns a high similarity score for “change phone number in the staff directory” when the question is “I changed phones; how do I sign in?” The wording overlaps, but does the result answer the question? This lesson focuses on interpreting a similarity score and judging passage relevance, not on how embeddings are built.

## Read the score as a ranking signal

For how embeddings represent content and enable semantic search, see the published [Embeddings lesson](/en/llm-fundamentals/embeddings/). A score is a signal produced by one search setup; it is not a probability that a passage is correct or a universal measure of relevance. Some systems report similarity, where a higher value is closer; others report distance, where a lower value is closer. Check which convention is in use before interpreting the number.

The model, metric, index, and candidate collection all affect the scale. A threshold that works for one setup may fail in another, so do not compare scores across systems or treat a universal cutoff as a relevance rule. Even within one setup, a high score tells you what to inspect first, not whether the passage is authoritative or answers the user’s need.

## Judge intent, not just shared wording

A paraphrase can be relevant even when it uses different words: “I lost access after changing phones” may be answered by a current guide titled “Recover access after replacing your phone.” But a page about changing the office phone directory number shares a keyword without addressing account recovery. Judge whether the passage answers the same intent, not how many terms it shares with the query.

Exact references and negation expose other near misses. If someone asks for policy code `AUTH-17`, a general account-recovery passage is not an adequate match just because it has a high score; verify the literal code and version in the source. And “keep the old phone active” is not equivalent to “disable the old phone,” even though the phrases are close. Check conditions and negation before treating a candidate as relevant.

## Review the passage before trusting it

Use a small set of realistic support questions: paraphrases, exact identifiers, and wording with a condition or negation. For each, decide in advance which dated source should answer it and which plausible near miss should not. Label returned passages as relevant, partial, or irrelevant, then read the text and its source details. This shows whether the ranking surfaces useful evidence for the task; the score itself is not a substitute for that judgment.

## Key takeaways

- A similarity score ranks candidates within a configured search setup; it is not a probability or universal cutoff.
- Judge whether a passage matches the user’s intent, including exact codes, conditions, and negation.
- Read the source and verify its version; a high score alone does not establish relevance or correctness.
