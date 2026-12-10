
One clean example can show the format, but it may not explain how to distinguish several support-ticket categories. When the rule has multiple meaningful cases or a recurring boundary, add a small, deliberate set rather than a pile of near-duplicates.

**Few-shot prompting** gives the model several worked examples—each a sample input paired with its intended output—before the new task input. Examples can make a pattern easier to follow, but the instructions still state the task and rules. They should not contradict those rules. [Google’s few-shot guidance](https://cloud.google.com/vertex-ai/generative-ai/docs/learn/prompts/few-shot-examples) recommends consistent examples and testing their effect.

## Show distinct cases consistently

Use the same category definitions as before. The instruction defines the categories and priority rule; the examples illustrate them:

```text
Classify the support ticket as Bug, Billing, Question, or Praise.
Bug = a product feature fails; Billing = a charge or payment problem;
Question = a request for information without a reported problem;
Praise = positive feedback without a request or problem.
If a product failure is reported, choose Bug even if the message also
includes praise. Return only one label from the list.

Example 1:
Ticket: “The setup guide was clear and easy to follow.”
Label: Praise

Example 2:
Ticket: “The app crashes when I open settings.”
Label: Bug

Example 3:
Ticket: “My card was charged twice this month.”
Label: Billing

Example 4:
Ticket: “Does the basic plan include SSO?”
Label: Question

Now classify:
Ticket: “The dashboard looks great, but exporting invoices gives an error.”
```

The expected output is `Bug`: the ticket reports a product failure, even though it also includes praise. The four examples use one format and cover different categories. The explicit priority instruction, not the examples alone, resolves the mixed case.

## Keep the set useful

Choose examples that add a meaningful distinction. Repeating five versions of the same billing complaint makes the prompt longer without showing new behavior. Keep the labels correct and the formatting consistent; a mislabeled pair can teach the wrong association. If an edge case matters, include a representative case and state the decision rule in words. Do not assume the model will infer a universal policy from a handful of examples.

Check the prompt on a fresh ticket, not one copied from the examples. For “I like the new dashboard, but it crashes when I open reports,” the stated rule makes `Bug` the checkable answer. If the prompt succeeds only on the samples, revise the definitions or examples and test again. More examples are not automatically better: they lengthen the prompt and can make it harder to maintain. [Anthropic’s best-practices guide](https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/claude-prompting-best-practices) recommends defining success criteria and evaluating changes.

## Key takeaways

- Few-shot uses several consistent input/output pairs to illustrate distinct cases.
- Instructions define the rules; examples demonstrate them and should agree.
- Add examples only when they teach a useful distinction, then test on new inputs.
