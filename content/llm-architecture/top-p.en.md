After this lesson, you should be able to tell when top-p is a better experiment than changing the whole sampling distribution. Imagine that an assistant’s support reply is usually appropriate, but an occasional unlikely word choice sends one sentence in an unhelpful direction. If that tail behavior is the specific issue, nucleus sampling offers a targeted control.

## Keep a probability mass, not a fixed number

At each step, the model ranks possible next tokens by probability. Top-p, also called nucleus sampling, keeps the smallest set of highest-probability candidates whose cumulative probability reaches the chosen threshold, then samples from that set. As the model’s distribution changes from one step to the next, the number of candidates can change too. A lower threshold generally removes more of the low-probability tail; a value of `1` usually leaves the full distribution available, subject to the implementation.

This differs from top-k, which sets a fixed maximum number of candidates. Top-p is useful when you want the candidate set to grow or shrink with how confident the model is at that particular step. It does not repair missing evidence or make a reply factually correct. The [nucleus-sampling paper by Holtzman et al.](https://arxiv.org/abs/1904.09751) introduced the method; [OpenAI’s parameter guide](https://platform.openai.com/docs/api-reference/parameter-details) and [Vertex AI generation documentation](https://cloud.google.com/vertex-ai/generative-ai/docs/multimodal/content-generation-parameters) describe provider-specific settings and ranges.

## Use it for a narrow tail problem

First confirm that the prompt, evidence, and output contract are already sound. If the whole reply is too erratic or too uniform, temperature is the broader control to investigate. If the main tone is working and only occasional low-probability detours are the problem, hold temperature and the other settings steady and test top-p—if the model exposes it.

For the ticket assistant, compare several drafts of the same ticket with a top-p change while keeping the prompt and model fixed. Review whether the support action remains faithful and whether the unwanted detours become less common. Do not treat one favorable sample as proof; choose a small, defined review set and compare the same criteria each time. Different providers can implement or expose sampling options differently, so consult the exact model’s documentation before reusing a value.

## Keep safety checks separate

Top-p controls which next tokens are eligible for sampling; it is not moderation, a factuality check, or a policy rule. A narrower candidate set can still contain an incorrect claim. For a customer-facing response, check the cited account facts and validate any proposed action independently. [OpenAI’s moderation documentation](https://platform.openai.com/docs/guides/moderation) illustrates the distinction between moderation controls and generation settings.

## Key takeaways

- Top-p retains candidates until their cumulative probability reaches a threshold, so the set size can vary by step.
- Try it when occasional low-probability detours are the problem and the rest of the response works.
- Keep evidence, policy checks, and moderation separate from sampling.
