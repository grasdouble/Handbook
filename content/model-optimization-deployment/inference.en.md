An internal assistant turns a sign-in ticket and dated product documents into a draft support summary. Inference is the model’s computation for that request, not the full service that receives and manages requests. [How does an LLM generate text?](/en/llm-architecture/how-does-an-llm-generate-text/) explains the generation loop; here you will identify where delays arise before and during that loop.

## Follow one inference request

For an autoregressive language model, inference commonly has two stages. During prefill, the model processes the input tokens and builds attention state. During decode, it generates output tokens step by step, reusing cached state. A longer input can make prefill take longer and delay the first output token. Once generation begins, decode speed affects how quickly the rest of the summary arrives. [NVIDIA's TTFT metric documentation](https://docs.nvidia.com/nim/benchmarking/llm/latest/metrics.html) describes time to first token and its relationship to prompt processing.

```mermaid
flowchart LR
    A["Ticket plus dated context"] --> B["Prefill input tokens"]
    B --> C["Read and update attention KV cache"]
    C --> D["Decode next token repeatedly"]
    D --> C
    D --> E["Return draft summary"]
```
The diagram shows prefill followed by repeated decode with cached attention state.

The KV cache consumes memory as tokens accumulate, and concurrent sequences need their own cache state. This is separate from the model's weights. Longer prompts can therefore affect both time to first token and memory. Reusing the same dated product context may make a support prompt unnecessarily long; retrieve only the relevant material and keep the ticket synthetic and read-only. Do not remove context that is required for a faithful summary just to improve a metric.

## Separate inference from serving symptoms

Inference metrics describe model computation: time to first token, time between output tokens, and generated-token throughput answer different questions. Serving adds queueing, request limits, batching, network time, and scheduling. A long wait before any output may come from prefill or a queue; slow output after the first token may point to decode or shared-resource contention. These are hypotheses to investigate, not diagnoses from one metric alone.

When requests overlap, continuous batching can improve GPU use, but batching policy and queueing can also change individual request latency. The [vLLM optimization guide](https://docs.vllm.ai/en/stable/configuration/optimization/) describes relevant engine controls. For a local machine, [llama.cpp with GGUF](https://huggingface.co/docs/hub/gguf-llamacpp) is another deployment path. If weight memory is the constraint, [bitsandbytes quantization](https://huggingface.co/docs/transformers/main/en/quantization/bitsandbytes) changes the weight representation; it does not by itself fix long prompts or queueing.

Checkpoint: for a slow support summary, first ask whether the delay is before the first token, between tokens, or before the request reaches inference. Then inspect prompt length, cache pressure, and queueing separately. Compare the same synthetic ticket and dated documents under the same settings; do not claim a speedup until it has been measured on the target engine and workload. Keep any consequential account change behind human confirmation.

## Key takeaways
- Inference comprises input prefill and output decoding; serving also includes request and queue management.
- Prompt length affects prefill and cache use; concurrency affects cache and scheduling.
- Diagnose by latency phase and verify changes on the intended workload.
