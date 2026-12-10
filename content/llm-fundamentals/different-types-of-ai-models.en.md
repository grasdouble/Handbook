After this lesson, you should be able to choose a model approach by the output a task requires. Consider a support ticket that says password-reset emails arrive, but the new password is rejected. The right first model depends on whether the team needs a route, a score, similar past cases, or a written reply—not on which model name sounds newest.

## Start with a measurable answer

If the output is one category from a known set—such as “billing,” “login,” or “other”—the task is **classification**. With labeled examples, a supervised classifier learns to predict those labels; [Google’s classification overview](https://developers.google.com/machine-learning/crash-course/classification) explains the basic setup. If the output is a number, such as an estimated wait time, **regression** may fit. It learns from examples with measured numeric outcomes ([Google’s regression lesson](https://developers.google.com/machine-learning/crash-course/linear-regression)). Both approaches need representative training data and a way to measure errors.

If tickets have no labels and the goal is to discover recurring groups, **clustering** can organize similar examples for human review ([Google’s clustering overview](https://developers.google.com/machine-learning/clustering/overview)). A cluster is a pattern to inspect, not automatically a correct category or decision.

## Separate search from writing

An **embedding model** converts content into a vector—a list of numbers useful for comparing similarity. A support system can embed the ticket and search a collection of help articles for passages with related meaning. It returns vectors or matches, not a customer-ready explanation. The [Google embeddings lesson](https://developers.google.com/machine-learning/crash-course/embeddings/video-lecture) introduces this representation.

A **generative model**, such as a large language model (LLM), produces text or another open-ended output. It can use the retrieved passages to draft a response, but retrieval and generation are separate steps: a relevant match does not prove the passage is correct, and a fluent draft does not prove it followed the passage. Keep the source visible and verify the proposed answer.

Other model families address different jobs. **Reinforcement learning** trains behavior through actions and rewards in an environment; [AlphaGo’s research paper](https://www.nature.com/articles/nature16961) is a well-known example. An **image-generation model** produces images. A **multimodal model** can process or produce more than one data type, such as text and images; the [Gemini model documentation](https://ai.google.dev/gemini-api/docs/models) describes examples across modalities. These labels describe capabilities and training approaches, not a single mutually exclusive taxonomy.

## Make the choice against the task

For the password ticket, a fixed team destination suggests classification; an estimated response time suggests regression; finding similar cases suggests embeddings; writing a tailored reply suggests a generator. A product may combine these components, but each should have its own evaluation: routing accuracy, retrieval relevance, or whether the draft is faithful and useful. Start with the narrowest approach that can meet the objective, then add a generative model only when the task needs open-ended language.

## Key takeaways

- Choose by required output: label, number, group, similarity match, or new content.
- Embeddings retrieve or compare related items; a generative model writes an answer.
- A combined system still needs separate checks for each component’s job.
