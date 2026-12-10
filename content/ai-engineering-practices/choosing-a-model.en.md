Choose a model by testing whether it meets one support task’s quality bar, not by guessing which name is “best.” In this lesson, an internal assistant drafts a sign-in reply from a dated guide and a synthetic, read-only ticket; a staff member reviews the draft and confirms any consequential change.

## Define the task before comparing models

Make the task narrow enough to score. For example: identify the relevant passage in the fictional “Sign-in recovery guide, 2026-10-01,” summarize it in plain language, cite the guide revision, and say when the ticket lacks enough information. The assistant does not reset credentials or change account settings. Use a small, representative set of synthetic tickets, including a routine question, an ambiguous request, a missing-source case, and an outdated-document case. Replace names, emails, tokens, and account identifiers with invented values.

Write acceptance criteria before running comparisons. A useful rubric can check whether the draft matches the cited passage, avoids unsupported steps, flags uncertainty, and stays within the requested format. Ask a reviewer to label important errors rather than relying on a single aggregate score. This establishes what “good enough” means for this product instead of borrowing a public leaderboard as a product requirement.

## Compare trade-offs with evidence

Run candidate models on the same fixtures with the same prompt and retrieved passages. Record task quality, output consistency, response delay, and price using provider information and your own controlled observations; do not assume one model is always faster or cheaper for every workload. The [OpenAI latency guide](https://platform.openai.com/docs/guides/latency-optimization) suggests factors to measure, not a prediction for your workload. Consider how costly an incorrect draft would be. A low-risk wording preference may tolerate a less capable candidate; an answer that could mislead staff about account recovery needs a stronger review bar and a human decision.

Public model catalogs can help create a shortlist: [Anthropic’s model overview](https://docs.anthropic.com/en/docs/about-claude/models/overview) explains its model families, and [Hugging Face Models](https://huggingface.co/models) lets you explore open-weight options and licenses. These pages do not determine whether a candidate fits your task. The [OpenAI evaluation guide](https://platform.openai.com/docs/guides/evals) is a useful reference for evaluating model outputs against explicit criteria; keep your own examples representative of the intended workflow.

## Make a reversible choice

Pick the least costly candidate that passes your quality and review requirements in the comparison you actually ran. Keep the chosen model and prompt version visible in internal diagnostics, without retaining ticket text. If no candidate passes, narrow the task, improve retrieval, or route more cases to staff instead of quietly lowering the bar. Re-run the same fixtures when the model, prompt, or source-selection logic changes, and inspect failures before rollout.

This lesson concerns model capability and task fit. Where inference runs—through a hosted API or on infrastructure you operate—is a separate decision involving data policy and operational ownership. Do not treat the model choice as permission to send real ticket data to a service; redact by design and verify your organization’s approved data path first.

## Key takeaways

- Define a task and review bar before comparing model names.
- Compare candidates on the same synthetic examples and record trade-offs.
- Keep model selection separate from where the model is hosted.