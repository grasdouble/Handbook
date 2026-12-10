Use query expansion only when evaluation shows that staff wording repeatedly hides a relevant support passage from retrieval. This lesson follows a synthetic, read-only sign-in ticket and explains how rewrites can add candidate evidence without becoming evidence themselves.

## Confirm a wording gap

Imagine a staff member asks, “Why does login hang after SSO?” while a dated product guide describes a “federated sign-in timeout.” First check whether that guide is absent from the candidate results or merely ranked too low. Expansion can help when alternate wording brings a missed passage into the candidate set; it will not fix poor ranking by itself. Compare the same labeled queries before and after each change.

Start with one rewrite that preserves the symptom, product version, and any exact error code. If evidence still shows a vocabulary mismatch, try a small number of distinct variants and merge their result lists by rank. [Azure query rewrite](https://learn.microsoft.com/en-us/azure/search/semantic-how-to-query-rewrite) and the [LlamaIndex query transformation cookbook](https://docs.llamaindex.ai/en/stable/examples/query_transformations/query_transform_cookbook/) describe rewrite and multi-query approaches. Rank-based fusion such as [Elastic reciprocal rank fusion](https://www.elastic.co/docs/reference/elasticsearch/rest-apis/reciprocal-rank-fusion) avoids treating scores from separate searches as directly comparable.

## Add stronger expansion cautiously

HyDE asks a model to draft a hypothetical answer-like passage, then uses that text to search; [the paper](https://arxiv.org/abs/2212.10496) studies this approach. Query2doc similarly uses pseudo-document text to expand a query ([paper](https://arxiv.org/abs/2303.07678)). These techniques may help when user phrasing differs substantially from the support corpus, but generated text can introduce assumptions or neighboring topics. Use it only as a retrieval seed. The assistant must answer from the actual dated source passage, not from the hypothetical answer or generated query.

Cap the number of variants and candidate results, deduplicate repeated queries and source passages, and inspect which variant found each relevant passage. Every extra query adds search work and may add noise or latency. Keep the example ticket synthetic; do not send raw ticket dumps, account details, or secrets to an expansion model. If an approved environment processes real tickets, follow its data-handling rules. Expansion must never trigger a sign-in change or another consequential action.

## Keep or remove the extra step

Evaluate recall at the same cutoff, precision of the merged list, answer faithfulness, and latency against the unexpanded baseline. Check that a gain comes from previously missed relevant source passages rather than more duplicate or irrelevant candidates. If the relevant guide was already in the candidate set, improve ranking; if it remains absent after a few distinct rewrites, inspect chunking, metadata, language coverage, or the index. Keep only the lightest expansion that produces a repeatable useful gain, and have an authorized human confirm consequential support actions.

## Key takeaways

- Expand for demonstrated wording gaps, not to disguise ranking or indexing problems.
- Rewrites and hypothetical passages are search inputs, never authoritative support evidence.
- Compare merged retrieval quality and latency with a baseline before keeping expansion.
