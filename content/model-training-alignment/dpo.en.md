
If an internal support assistant has two plausible ways to answer a synthetic sign-in ticket, human reviewers can mark which response better follows the behavior contract. This lesson’s objective is to explain how Direct Preference Optimization (DPO) learns from that chosen-and-rejected pair, and how it differs from both supervised examples and RLHF.

## DPO trains directly from preference pairs

A DPO example contains a prompt, a preferred completion, and a rejected completion. Suppose a read-only ticket lists Pro and a dated approved article says SSO is available on Enterprise. Reviewers prefer a response that cites the article, avoids claiming that the user qualifies, and says a human must confirm any plan change over one that promises an upgrade. That chosen/rejected comparison is preference data; it is not a supervised target that says the chosen wording is the only correct answer.

The [DPO paper](https://arxiv.org/abs/2305.18290) describes optimizing the policy directly from these comparisons relative to a reference model. Unlike the [InstructGPT RLHF pipeline](https://arxiv.org/abs/2203.02155), standard DPO does not first train a separate reward model and then run a reinforcement-learning policy-optimization stage. The preference signal enters the policy’s training objective directly. A DPO model is still a response policy; the pair is still a human judgment; neither is a reward model. DPO’s derivation relates preferences to an implicit reward, but that does not mean the pipeline produces a separate reward-model component.

## Pair quality defines what the model can learn

Reviewers should compare responses to the same prompt and dated source context, using a clear policy: accurately cite the source, acknowledge missing ticket information, and avoid pretending to perform account changes. Do not label an answer preferred just because it is longer or sounds more confident. If both candidates are wrong, add a better candidate or exclude the pair instead of treating a weak comparison as a good target.

Preference pairs are different from SFT demonstrations. A demonstration provides an input and a response to imitate; a DPO pair provides two alternatives and a relative judgment. Neither is the same as a scalar reward assigned by a separately trained reward model. The [TRL DPO guide](https://huggingface.co/docs/trl/main/en/dpo_trainer) and [OpenAI DPO guide](https://developers.openai.com/api/docs/guides/direct-preference-optimization) describe tooling for explicit preference examples, but the training interface cannot make ambiguous labels reliable.

## Hold out evaluation and check limitations

Separate held-out synthetic tickets from the prompts and pairs used for training. Vary article dates, omit plan details, and include harmless questions as well as requests needing human approval. Compare the tuned policy with the starting policy on those cases. Review source use, accuracy, uncertainty, appropriate helpfulness, and unintended refusal or verbosity changes. Training loss or improved preference on the training pairs alone does not establish transfer to new tickets.

DPO is an offline method: it learns from collected comparisons, not from discovering new preferences during training. If the product policy changes, the examples may need review and refresh. If reviewers disagree about the desired behavior, resolve that disagreement before optimizing. And if the assistant lacks current product facts, retrieve the dated article rather than expecting preference tuning to update its knowledge. In all cases keep the ticket read-only and require human confirmation for consequential changes.

## Choose DPO for a stable comparison target

Consider DPO when the policy is clear, comparisons are consistently reviewed, and the chosen responses are meaningfully better than the rejected ones. Prefer supervised fine-tuning when you need to teach a repeatable response from demonstrations; consider an RLHF workflow when its distinct reward-model and policy-optimization loop is justified. Simpler training plumbing does not remove the need for clean labels or held-out evaluation.

## Key takeaways

- DPO uses prompt-level chosen/rejected pairs to update a policy against a reference.
- Preference pairs are not demonstrations, reward scores, or a separately trained reward model.
- Hold out synthetic tickets and check transfer, source use, and unintended behavior changes.
