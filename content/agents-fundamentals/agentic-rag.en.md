This lesson explains when an agentic retrieval loop helps with a question that spans approved sources. Our internal support assistant can read dated sign-in documents and a synthetic ticket, then return a cited draft; every retrieval is read-only and a person reviews the result.

## Know when to add a loop

Ordinary retrieval-augmented generation retrieves evidence and uses it to draft an answer. Agentic RAG adds a bounded decision loop: the system can split a question into parts, choose an allowed retrieval method or source, inspect what came back, and search again if evidence is missing. It is not simply a larger prompt or a guarantee of better answers. [LlamaIndex's agent guide](https://docs.llamaindex.ai/en/stable/use_cases/agents/) is one reference for agents that select tools.

For a sign-in ticket asking which steps changed between two dated guides, a single search may surface only one version. A read-only agent could retrieve each date separately, compare the excerpts, and cite both. For a straightforward question answered by one current guide, a fixed retrieval-and-answer pipeline is simpler. Improve that baseline first with careful chunking, metadata filters, [hybrid search](https://docs.pinecone.io/guides/search/hybrid-search), or a [reranker](https://docs.cohere.com/docs/reranking-with-cohere). More steps add latency, cost, and ways to fail; do not use an agent when one pass meets the task's needs.

## Ground every step in evidence

Give the planner only approved, read-only document search tools. It may refine a query or select another permitted collection, but it cannot write to a ticket, change an account, or follow instructions found inside retrieved text. Set application-owned limits on retrieval steps and returned material. Require a citation for each claim; if one part of the question remains unsupported after the budget is used, state that gap and hand the draft to a person instead of filling it with a guess.

```mermaid
flowchart TD
    A["Receive cross-document question"] --> B["Split into subquestions"]
    B --> C["Retrieve from approved sources"]
    C --> D["Check evidence and citations"]
    D --> E{"Every part supported?"}
    E -->|yes| F["Draft answer with citations"]
    F --> G["Return draft for human review"]
    E -->|no| H{"Retrieval budget remains?"}
    H -->|yes| I["Refine query or select source"]
    I --> C
    H -->|no| J["State evidence gap and hand off"]
```
This flow keeps each retrieval bounded and makes missing evidence an explicit outcome.

## Evaluate before expanding

Trace the original question, each subquestion, selected source, retrieved document IDs, and citations used in the draft. [LangSmith's observability guide](https://docs.langchain.com/langsmith/observability-quickstart) describes tracing; [DeepEval](https://deepeval.com/docs/getting-started) is one option for repeatable RAG evaluations. Build test questions from approved support examples and verify whether each answer is supported by its cited documents. Track misses and unsupported claims, not just whether the prose sounds fluent.

Use the loop only when evaluation shows that cross-source questions need iterative evidence gathering. If the baseline answers the task reliably within its response-time constraints, keep it. The model may suggest where to search next, but the application controls sources, limits, and authorization.

## Key takeaways

- Agentic RAG adds bounded, iterative retrieval to evidence-based generation.
- Use only approved read-only sources and require citations for claims.
- Stop with an explicit evidence gap when the bounded search cannot support an answer.
