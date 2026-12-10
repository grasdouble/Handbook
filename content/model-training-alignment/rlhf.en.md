
An internal support assistant may know the product terms yet answer too confidently, refuse harmless sign-in help, or imply it changed an account. This lesson’s objective is to explain how human feedback guides a policy through distinct data and training stages, and what held-out checks keep that process honest.

## RLHF has separate training signals

In the [InstructGPT recipe](https://arxiv.org/abs/2203.02155), reinforcement learning from human feedback (RLHF) follows supervised fine-tuning (SFT) on demonstrations. A demonstration is an input paired with a response that shows the behavior to imitate. It is not a preference comparison or a reward.

Next, people compare candidate responses to the same prompt. For example, for a synthetic read-only ticket that says Pro and a dated article that says SSO is available on Enterprise, a reviewer may prefer the answer that cites the article, avoids claiming eligibility, and leaves changes to a human. The comparison says which response is preferred; it is not itself a demonstration of the only acceptable wording. A reward model learns to predict such comparisons and assigns scores to candidate responses. It is neither the policy that answers tickets nor the human preference pair.

The policy is then optimized using the reward model, often with a reinforcement-learning method such as [PPO](https://arxiv.org/abs/1707.06347). A reference-policy constraint can help limit how far the updated policy moves. In short: demonstrations train SFT, comparison labels train a reward model, and the reward signal guides policy optimization. Each stage has its own data and failure modes.

```mermaid
flowchart LR
    A[SFT on human demonstrations] --> B[Collect human preference pairs]
    B --> C[Train reward model on comparisons]
    C --> D[Optimize response policy with RL]
    D --> E[Evaluate on held-out tickets]
    E --> F{Meets behavior contract}
    F -->|No| B
    F -->|Yes| G[Human review before deployment]
```
The diagram distinguishes the demonstration, preference, reward-model, and policy stages.

## Make the reward signal answer to a policy

Before collecting comparisons, define what reviewers should value: use the supplied dated source, be clear about uncertainty, answer harmless questions, and never claim to make a consequential change. Calibrate reviewers with examples and examine disagreements. If the policy is vague, a reward model can learn inconsistent judgments rather than resolve them.

A learned reward is only an approximation of those judgments. The policy may discover that verbose answers, unnecessary refusals, or confident-sounding guesses score well, even when they violate the intended behavior. This is reward hacking: optimization follows the scoring signal, not the team’s unrecorded intent. Monitor these failure categories and keep a rollback option; a higher reward-model score alone is not proof of better support.

## Evaluate on unseen cases

Keep held-out synthetic tickets and dated articles separate from demonstrations and preference comparisons. Include changed article dates, missing ticket details, benign requests, and cases where approval is required. Review the policy’s source attribution, accuracy, uncertainty, refusal behavior, and whether it avoids claiming to act. Also check general support quality for regressions. Reusing the same comparisons for evaluation would make the result less informative.

RLHF adds a reward model and an optimization loop, so it takes more data operations and monitoring than SFT alone. If the desired behavior is stable and well represented by clean preference pairs, [DPO](https://arxiv.org/abs/2305.18290) offers a different offline approach without a separately trained reward-model stage. Neither method replaces policy review, held-out evaluation, or human confirmation of consequential account changes.

## Key takeaways

- Demonstrations, preference pairs, reward scores, and the response policy are distinct.
- RLHF uses comparisons to train a reward model, then uses its signal to optimize a policy.
- Test on held-out synthetic cases and watch for reward hacking and regressions.
