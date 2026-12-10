Sizing memory from a model download is misleading: a support-summary model also needs room for its runtime and active requests. Learn to make a unit-aware estimate, then identify what it leaves out before choosing a GPU.

## Convert parameter counts into bytes

For a rough lower bound, multiply the parameter count by bytes per stored parameter. A 7-billion-parameter model in FP16 or BF16 needs about 14 billion bytes: 14 GB in decimal units, or about 13.0 GiB. The same count in FP32 is about 28 GB, or 26.1 GiB. GPU tools may show GiB even when a product page advertises GB, so compare like units. FP16 and BF16 both use two bytes per value; their numerical formats differ, but their nominal weight size does not.

| Weight representation | Nominal bytes per parameter | What the estimate means |
| --- | ---: | --- |
| FP32 | 4 | Full-precision weight storage only |
| FP16 or BF16 | 2 | Half-width weight storage only |
| 8-bit | 1 | Nominal low-bit weight storage |
| 4-bit | 0.5 | Packed-value ideal before metadata |

These are not full GPU requirements. Quantized formats can add scales, zero points, or other metadata, and modules may remain at a higher precision. Kernels, allocator reservations, temporary workspaces, and fragmentation also consume memory.

## Keep serving and training terms distinct

For a serving process, start with weights, the key-value (KV) cache, and runtime overhead. The cache stores attention keys and values for tokens already processed; its size grows with sequence length and concurrent sequences. A useful model-specific expression per sequence is `2 × layers × KV heads × head dimension × bytes per cache value × cached tokens`. The factor of two is for keys and values. Architecture, cache precision, and engine choices all affect the result, so use the model and engine configuration rather than a universal per-token guess.

Training adds terms that do not belong in this serving estimate: gradients, optimizer states, and activations. Batch size, sequence length, optimizer, precision, and activation checkpointing affect them. Do not apply a training multiplier to a serving estimate or assume a weight-only number includes them.

## Use the estimate as a planning bound

For a synthetic, read-only sign-in ticket, estimate only the model weights first, then add cache for the maximum planned prompt-plus-generation length and simultaneous sequences. Add runtime headroom separately. The calculation does not predict actual peak allocation, speed, or a safe concurrency level; verify those with the selected model, engine, and representative workload before deployment. Keep dated product documentation as retrieved context rather than treating it as a memory term.

Checkpoint: calculate just the weights for 7B parameters at FP16. A checkable result is 14 GB decimal, approximately 13.0 GiB, before cache, runtime, and other allocations. If a card has less usable memory than that, the weights alone cannot fit at that representation. If they fit, it still does not prove that the service fits.

## Key takeaways
- Convert bytes, GB, and GiB explicitly; weight size is only a lower bound.
- Count serving cache and runtime separately from training gradients, optimizer states, and activations.
- Treat estimates as planning aids, not measurements of peak VRAM.
