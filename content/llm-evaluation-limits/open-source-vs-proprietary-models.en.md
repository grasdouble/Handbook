Choosing a model for a support assistant is also choosing where ticket data goes, who maintains the service, and what you can change later. “Open” can mean different things in AI, so decide based on concrete rights and responsibilities—not a label.

## Open weights do not automatically mean open source

In traditional software, **open source** has a defined meaning. The [Open Source Initiative’s definition](https://opensource.org/osd) includes access to source code and rights to modify, redistribute, and share derived software. A language model also has learned **weights**: numerical parameters that encode patterns acquired during training. Downloading those weights lets you run a model yourself, but does not by itself provide the training data, complete training recipe, or the same rights to modify and redistribute the work.

That is why **open-weight** is often the more precise description. For example, [Meta’s Llama 3.1 announcement](https://ai.meta.com/blog/meta-llama-3-1/) offers a downloadable model family; check its license and conditions for your intended use instead of assuming that downloadable means OSI-compliant open source. Licensing can affect commercial use, redistribution, or derivative models.

## Compare the real operating boundary

If the assistant handles sensitive tickets, a hosted API sends prompts to a provider’s service. That can be the fastest way to prototype: providers such as [OpenAI](https://platform.openai.com/docs/models) and [Anthropic](https://docs.anthropic.com/en/docs/about-claude/models/overview) manage the model-serving hardware, while you integrate the endpoint and pay according to the provider’s [pricing](https://platform.openai.com/docs/pricing). Check the specific service’s retention, logging, region, and training policies; OpenAI’s [data controls guide](https://platform.openai.com/docs/guides/your-data) is one example of why those details matter. Terms vary by product and account.

With open weights, you can run inference inside infrastructure you control, pin a model version, and choose where requests and logs are stored. That can help with privacy boundaries and repeatable deployments, but it does not automatically make the system secure or private. Your team takes responsibility for access controls, updates, monitoring, hardware capacity, availability, and quality evaluation. A downloaded model can also have license limits.

Compare total cost, not just API price against “free weights.” Hosted use has low setup effort and a usage bill that changes with volume. Self-hosting adds hardware or cloud capacity, engineering, maintenance, and the cost of unused capacity; it may become worthwhile at sustained volume or when control is a firm requirement. Benchmark both options on the same support cases and include latency, failure recovery, and review burden.

## Choose for a named requirement

Start with a hosted API when speed and a managed service matter most and the provider’s data terms fit your use. Consider open weights when you can name a need—such as an approved private deployment, a pinned version, or sustained workload economics—and can fund its operation. Before adopting any model, verify its license, data boundary, and quality on your own cases. “Open source” and “proprietary” are not substitutes for that check.

## Key takeaways

- Downloadable weights are not the same as source code, training data, or OSI open-source rights.
- Hosted APIs reduce operations; self-hosting increases control but transfers maintenance and security work to you.
- Choose based on license, privacy boundary, total cost, and measured task quality.
