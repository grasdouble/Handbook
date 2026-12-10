Some failures are not visible in a schema check. A reply may be factually plausible yet sound accusatory, fail to explain what is unknown, or leave the next support agent unsure what to do. Human evaluation is useful for these judgments and for deciding which of two imperfect answers better serves the user.

## Define what raters should judge

Imagine two summaries of a ticket where a customer says they canceled a subscription but received another renewal charge. One says the cancellation is complete; the other reports the charge and leaves the cancellation status to be checked. A human reviewer should not simply pick the more polished sentence. The rubric should ask separate questions: are the stated facts supported, is uncertainty clear, is the handoff useful, and is the tone respectful? A specific rubric turns disagreement into a clue about what is unclear.

Write and test the guidance before recruiting a large group. The [Hugging Face human-evaluation guidebook](https://github.com/huggingface/evaluation-guidebook/blob/main/contents/human-evaluation/using-human-annotators.md) recommends iterative guideline design and quality estimation. [Human Signal’s quality guide](https://docs.humansignal.com/guide/quality) likewise treats review, adjudication, and agreement tracking as part of the work. Give raters examples of clear passes, clear failures, and borderline cases; discuss them before collecting labels at scale.

## Choose a rating format that fits

Use pass/fail for a non-negotiable requirement such as exposing a private account detail. An anchored [Likert item](https://www.qualtrics.com/experience-management/research/likert-scales/) can track one dimension, like usefulness, but specify what each end and the middle mean. Avoid asking a rater to combine accuracy, tone, and completeness into one score.

When a release decision asks which of two candidate replies you would actually show, use a blinded pairwise comparison. The [Bradley–Terry model](https://www.jstor.org/stable/2334029) can summarize preferences across many such comparisons, but it does not explain the reason for them; keep the rubric and a short rationale. Pairwise review takes more judgments than rating one answer, so reserve it for close or consequential choices.

## Treat disagreement as information

Agreement statistics describe consistency, not truth. [Cohen’s kappa](https://doi.org/10.1177/001316446002000104) is commonly used for two raters assigning categories; [Krippendorff’s alpha](https://repository.upenn.edu/asc_papers/43/) can accommodate more raters, missing labels, and different measurement levels. Neither coefficient tells you whether a shared rubric is valid. Review the examples people interpret differently, revise ambiguous instructions, and adjudicate decisions that affect a release.

Protect quality by managing fatigue as well. The [survey of annotation quality](https://aclanthology.org/2024.cl-3.1/) describes how instructions, review design, adjudication, and annotator management affect labels. Keep sessions short, mix in calibrated examples, and watch disagreement over the course of a shift; a late-session rise may signal fatigue or confusing criteria, not careless people.

For practice, ask two reviewers to rate the same small set of ticket replies independently. Success is not perfect agreement: it is being able to explain each disagreement using the rubric and improve any instruction they read differently.

## Key takeaways

- Use people for subjective, ambiguous, and comparative judgments—not checks a parser can settle.
- Separate rubric dimensions and choose pass/fail, anchored scores, or pairwise review for the decision.
- Treat agreement and fatigue as quality signals to investigate, not proof that the labels are correct.
