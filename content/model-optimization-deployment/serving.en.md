An internal support assistant receives a synthetic, read-only sign-in ticket and dated product documentation, then returns a draft summary for a person to review. The model's calculation is inference; running that capability as a dependable product is serving. This lesson focuses on the boundary between the two.

## Serving is more than inference

Inference computes a response for an input. Serving operates the endpoint around that computation: it accepts requests, enforces access and input limits, queues work, applies timeouts, reports health, and returns a response. It also needs deployment and versioning choices so an operator can tell which model handled a request. None of those responsibilities makes an answer correct; the application should show the summary as a draft, and a person confirms any consequential account change.

Start with a model server that fits the deployment rather than inventing a platform. [vLLM online serving](https://docs.vllm.ai/en/latest/serving/online_serving.html) documents a GPU serving option. [Ollama's API](https://docs.ollama.com/openai) offers an interface for local use, while [llama.cpp](https://github.com/ggml-org/llama.cpp) is an option for GGUF-based runtimes. Their capabilities and supported configurations differ; an API shape that resembles another server does not make their operational behavior identical.

```mermaid
flowchart LR
    A["Ticket and dated documents"] --> B["Authenticate and apply request limits"]
    B --> C["Serving endpoint"]
    C --> D["Model inference"]
    D --> E["Draft summary"]
    E --> F["Human review"]
    F --> G["Confirm consequential change if needed"]
```
The flow separates the serving boundary, model computation, and human confirmation.

## Decide what healthy means

A process that is running may still be unable to serve useful requests. Kubernetes [startup, readiness, and liveness probes](https://kubernetes.io/docs/tasks/configure-pod-container/configure-liveness-readiness-startup-probes/) answer different lifecycle questions; readiness is especially relevant to whether a workload should receive traffic. A low-cost endpoint check can establish that a server responds, but it does not prove that generated summaries meet the task requirements. Define a safe, bounded application check separately if you need to test generation.

Set maximum prompt and output lengths, request timeouts, and a concurrency or queue policy according to the product's needs. Log a request identifier, latency, model revision, and token counts while avoiding unnecessary ticket contents or other sensitive data. If a fallback exists, decide in advance whether its model and behavior are acceptable; silently switching to a different model can change the summary. The [Models API](https://platform.openai.com/docs/api-reference/models/list) is one example of a model-list endpoint, not a complete health guarantee.

Checkpoint: if the server responds to a model-list request but has not generated a support summary, what has been shown? Only that the endpoint answered that request. It has not demonstrated generation readiness, summary quality, or a safe account-change workflow. Keep those claims separate in the runbook.

## Key takeaways
- Inference computes an output; serving operates the endpoint and its lifecycle.
- Define readiness, limits, observability, and fallback behavior explicitly.
- Return support summaries for human review; do not treat a healthy process as proof of a correct answer.
