An internal support assistant needs to summarize sign-in tickets while leaving account changes to a person. Quantization can reduce model-weight storage, but it does not guarantee the same output quality, runtime memory, or speed. This lesson helps you compare representations without mistaking nominal bit width for a deployment result.

## Change weight representation, then evaluate

Quantization represents weights with fewer bits, often using scales and other metadata to map compact values back during computation. An 8-bit or 4-bit weight format describes storage, not necessarily every computation's precision: some layers or intermediate operations can use higher precision. Actual memory depends on the format and implementation. Four bits have a nominal packed size of half a byte per parameter, not a promise that a complete model occupies exactly that amount.

| Candidate | Scope to understand | Decision to check |
| --- | --- | --- |
| FP16 baseline | 16-bit weight representation | Keep as a comparison point |
| 8-bit bitsandbytes | Lower-bit loading in Transformers | Check the required memory and task behavior |
| 4-bit NF4 | A 4-bit format used in QLoRA workflows | Test the exact model and runtime |
| AWQ | Activation-aware weight quantization | Check calibration and engine support |
| GGUF Q4 or Q8 | Quantized variants in a GGUF artifact | Check the selected llama.cpp runtime and target |

The [bitsandbytes documentation](https://huggingface.co/docs/transformers/quantization/bitsandbytes) describes Transformers loading options. [QLoRA](https://arxiv.org/abs/2305.14314) uses NF4 in its training approach; NF4 is a specific format, not a synonym for all four-bit quantization. [AWQ](https://arxiv.org/abs/2306.00978) is a separate method. [GGUF](https://github.com/ggml-org/llama.cpp/blob/master/docs/gguf.md) is a model-file format, and [llama.cpp](https://github.com/ggml-org/llama.cpp) is a runtime that supports it; neither label by itself guarantees a particular speed or quality.

```mermaid
flowchart TD
    A["Keep an FP16 reference"] --> B{"Weights fit with headroom?"}
    B -->|Yes| C["Evaluate the reference"]
    B -->|No| D["Test a supported lower-bit format"]
    D --> E["Evaluate the same support cases"]
    C --> F{"Quality and latency acceptable?"}
    E --> F
    F -->|Yes| G["Record format and configuration"]
    F -->|No| H["Revert or choose another deployment"]
```
This decision path keeps a reference and checks the actual support workload before selecting a format.

## Compare on the same support task

Use the same model revision, synthetic read-only sign-in ticket, dated product documents, prompt, and decoding settings for each candidate. Compare whether the summary cites the right document version, preserves uncertainty, stays in the requested structure, and avoids claiming that it changed an account. A human must confirm any consequential change. Include longer document context and both English and French cases if the assistant is expected to handle them; a short example alone cannot establish equivalence.

Record the model and quantization configuration, engine, usable memory, prompt and output limits, and the evaluation set. These are configuration details, not evidence that a format always saves a fixed percentage or causes a fixed quality loss. Reject a candidate if required cases degrade or if it misses the memory or latency budget. If no tested format meets the need, keep the reference and reconsider the model or hardware instead of silently lowering the quality bar.

## Key takeaways
- Quantization changes weight representation; nominal bits do not equal full runtime memory.
- NF4, AWQ, and GGUF refer to distinct formats or methods, not interchangeable quality guarantees.
- Compare candidates on identical, representative support cases and retain human review.
