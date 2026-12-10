Evaluate a support RAG system by locating where useful evidence is lost or misused: source selection, retrieval ranking, context assembly, or answer generation. Treat each stage as a separate diagnostic question; an overall score can hide the component that needs attention.

## Separate retrieval from answer quality

Use a synthetic, read-only sign-in ticket and dated support documents. For each query, record the approved source and revision, the relevant chunks or documents, and the final context passed to the model. Keep the judged unit and labels consistent through comparisons. Include questions across languages, document ages, and missing-evidence cases; do not let an easy successful path stand in for the workflow.

Read retrieval and answer results side by side, not as interchangeable scores. Use recall to ask whether labeled evidence enters the results and precision to inspect the returned list, keeping the unit and cutoff from the corresponding lesson. Then inspect the exact assembled context and assess factual claims against it for faithfulness. A retrieval miss, context-assembly miss, and unsupported answer require different fixes.

## Locate the failing stage

If a relevant source is absent from candidate results, inspect corpus coverage, query handling, filters, chunk boundaries, and retrieval recall. If useful passages appear but distractors dominate the shortlist, examine ranking and precision. If correct evidence is retrieved but omitted or truncated before the model sees it, investigate context assembly. If evidence is present yet the answer adds an unsupported claim, inspect answer generation and policy. A supported answer based on an outdated guide is a source-selection or freshness problem, not faithfulness alone.

Compare failures by question family, language, source revision or age, and access filter. For each failed query, use a trace or run record to verify which source IDs and passages were retrieved and what exact context reached the model; a citation or final answer cannot reveal an omitted passage. Do not compensate for poor retrieval by blindly enlarging context or rewriting the answer prompt.

## Trace evidence through one run

A useful diagnostic record includes a privacy-safe synthetic ticket, expected source and revision, retrieval result list, assembled context, generated answer, and the stage judged to have failed. This lets a reviewer locate the point of loss without retaining raw support content. Instrumentation can connect these artifacts but is not itself a quality score; limit access and retention to the approved evaluation workflow.

Route findings to the owner of the failing component: content or corpus owners for stale or incomplete guidance, retrieval owners for ranking, filter, or chunking misses, and response or policy owners for unsupported claims despite available evidence. Keep the assistant read-only for support tasks; an authorized person handles any consequential account action.

## Key takeaways

- Keep one judged unit and a versioned evidence trail from source through final model context.
- Use retrieval diagnostics for missing or noisy evidence, and faithfulness review for unsupported answer claims.
- Assign each failure to corpus, retrieval, context assembly, or answer owners before changing the wrong stage.
