
Your support assistant understands sign-in tickets but omits source dates or implies it can change accounts. This lesson’s objective is to decide when supervised fine-tuning can teach a repeated response pattern and how to test transfer to unseen tickets.

## Fine-tuning teaches from examples

SFT trains on examples pairing an input with a desired output. Unlike broad pretraining, it teaches a defined response task; unlike preference training, it does not compare a preferred response with a rejected one. A target response is a demonstration, not a reward score or a policy.

Use SFT for stable habits such as citing an approved source and date, acknowledging uncertainty, and never claiming to change an account. For missing or stale product facts, retrieve the current dated article at answer time instead.
```mermaid
flowchart TD
    A{Repeated response pattern}
    A -->|No| B[Use prompt or retrieval]
    A -->|Yes| C{Target response agreed}
    C -->|No| D[Clarify policy first]
    C -->|Yes| E{Clean synthetic examples ready}
    E -->|No| F[Prepare input and target examples]
    F --> G[Fine-tune and evaluate]
    E -->|Yes| G
    G --> H{Held-out behavior improved}
    H -->|No| I[Review labels or simpler fixes]
    H -->|Yes| J[Human review before deployment]
```
The diagram helps decide whether a stable, repeated behavior gap warrants supervised fine-tuning.

## Make each demonstration teach the objective

Use a synthetic ticket with the approved article as context. The 12 August 2026 article says SSO is available on Enterprise; the read-only ticket lists Pro. A target answer might say, “The article dated 12 August says SSO is available on Enterprise. This ticket lists Pro; a person must confirm any plan change.” This teaches attribution, calibration, and the approval boundary.

Review targets for accuracy and consistency. Use synthetic data, remove secrets, and avoid contradictory answers to similar tickets. Separate rule examples from ticket-specific answers. See the [Transformers training guide](https://huggingface.co/docs/transformers/training) and [PEFT documentation](https://huggingface.co/docs/peft/index); tooling does not replace good labels.

## Evaluate on tickets the model has not seen

Set aside held-out synthetic tickets before training. Vary article dates, omit plan details, and include requests that require approval. Compare tuned and untuned models on the same inputs; reviewers should check source use, uncertainty, no claim of action, and regressions on ordinary support.

Training loss shows fit to examples, not transfer. If held-out results stall, inspect labels and context or try prompt and retrieval changes. [PEFT](https://huggingface.co/docs/peft/index) can reduce trained parameters, but does not improve label quality.

## Use SFT for a stable response pattern

Fine-tune only once the task and approval rule are stable. Keep fresh facts in dated retrieval, tickets read-only, and consequential changes human-approved. If reviewers disagree, settle policy first; for choices between plausible answers, use preference comparisons instead.

## Key takeaways

- SFT learns from input-and-target demonstrations, not preference pairs or reward scores.
- Use synthetic examples with dated source context and a clear approval boundary.
- Reserve held-out tickets and check transfer, source use, and regressions.
