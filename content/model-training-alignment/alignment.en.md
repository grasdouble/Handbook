
An assistant can know how to answer a sign-in question yet still ignore a current source, overstate certainty, or imply it changed an account. This lesson’s objective is to treat alignment as the behavior contract being pursued, not as the name of one training algorithm.

## Alignment describes the intended behavior

Alignment means shaping and evaluating model behavior against explicit goals and constraints: usefulness, honesty about uncertainty, privacy, appropriate refusal, and escalation. It is broader than any one post-training stage. Pretraining builds broad language capability; supervised fine-tuning teaches from demonstrations; preference methods shape choices among responses. None alone defines what the product ought to do. The [Model Spec](https://platform.openai.com/docs/model-spec) is one example of a written behavior specification, not a substitute for deciding what applies in your context.

For an internal support assistant, a practical contract might say: use the approved product article and cite its date; treat a synthetic ticket as read-only; say when the ticket lacks information; and require a human to confirm consequential changes. These are policy requirements that can be tested, not a promise that training will make the model infallible.

## Separate knowledge gaps from behavior gaps

Suppose the dated article says SSO is available on Enterprise, while the read-only ticket lists Pro. If the assistant cannot interpret the article even when it is supplied, the issue may be capability or language exposure. If it can interpret the article but invents eligibility, omits uncertainty, or claims to change the plan, the issue is grounding or behavior. Adding more alignment examples will not make missing product knowledge current; retrieval of an approved dated source may be the better remedy.

Write down the expected answer before choosing a method. In this example it should attribute the claim to the article and its date, explain only what the ticket supports, and leave any plan change for a human to confirm. If reviewers disagree about whether that response is correct, resolve the policy rather than turning disagreement into training labels.

## Evaluate the contract on held-out cases

Create synthetic evaluation tickets that were not used for training or prompt design. Vary the article date, omit relevant account information, and include harmless questions alongside requests that require approval. Review source accuracy, calibrated uncertainty, privacy, and the approval boundary; also check that ordinary sign-in help remains useful. A single overall score can hide a serious failure on one of these dimensions, so inspect the failure categories separately.

The [NIST AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework) offers a way to organize questions about context, impact, and risk. It does not choose the product’s risk tolerance for you. Methods such as [InstructGPT](https://arxiv.org/abs/2203.02155), [Constitutional AI](https://arxiv.org/abs/2212.08073), and [DPO](https://arxiv.org/abs/2305.18290) illustrate different ways to train toward desired behavior, but they depend on a clear target and careful evaluation.

## Pick a method only after the policy

Start with an explicit, reviewable behavior contract and a held-out evaluation set. Use retrieval for changing facts, demonstrations for a stable response pattern, and preference comparisons when reviewers must choose among plausible responses. Training can improve measured behavior, but it cannot settle a policy argument or guarantee performance on every unseen case. Keep the ticket read-only and preserve human approval for consequential changes.

## Key takeaways

- Alignment is the behavior goal; pretraining, SFT, and preference methods are different tools.
- Separate missing knowledge from a failure to follow a known rule.
- Define policy and held-out checks before tuning; keep consequential decisions with a human.
