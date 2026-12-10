
Your zero-shot support prompt already names the task and the allowed labels, but perhaps the model keeps adding commentary instead of returning one label. If the rule is clear and the main gap is the response pattern, a single demonstration can make that pattern concrete.

**One-shot prompting** includes one worked example: a sample input paired with the output you want. The example supplements the instruction; it does not replace the rule or the real ticket. [Google’s prompting strategies](https://ai.google.dev/gemini-api/docs/prompting-strategies) describe examples as a way to guide a model’s response pattern.

## Add one clean example

Keep the categories and decision rule explicit, then show one input-and-answer pair before the new ticket:

```text
Classify the support ticket as Bug, Billing, Question, or Praise.
Bug = a product feature fails; Billing = a charge or payment problem;
Question = a request for information without a reported problem;
Praise = positive feedback without a request or problem.
If a product failure is reported, choose Bug even if the message also
includes praise. Return only one label from the list.

Example:
Ticket: “I was charged twice for this month’s subscription.”
Label: Billing

Now classify:
Ticket: “The dashboard is clear, but exporting my invoices gives an error.”
```

The expected label for the new ticket is `Bug`: exporting fails. The worked example uses a different, clear case to show how one ticket maps to one concise label. The instruction still defines the task and categories; the demonstration shows the expected input/output shape. A single example does not teach every boundary or make the answer certain.

## Choose an example that teaches one thing

Use a short, representative pair with the exact format you want repeated. Here, `Billing` demonstrates a payment problem and a bare-label response. Avoid adding side commentary to the example if you do not want commentary in the answer. Also avoid treating the example as the only definition: if payment and product failures overlap in your real tickets, write a priority rule in the instructions rather than hoping one example settles it.

Try the prompt on a fresh payment ticket such as “My card payment was declined at checkout.” A checkable output is only `Billing`. If the model follows the example’s structure but assigns an incorrect category, clarify the category rule; if it gets the category right but adds prose, make the output constraint more explicit. [Anthropic’s best practices](https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/claude-prompting-best-practices) recommend clear success criteria and testing.

One-shot is useful when one clean case communicates a format or common pattern that is awkward to describe. If you need to show several different categories or distinguish a recurring edge case, move to a few examples rather than piling exceptions into one demonstration.

## Key takeaways

- One-shot means one worked input/output pair alongside the instructions.
- Keep the example short and consistent with the requested response.
- Fix unclear rules in the instructions; an example is a demonstration, not a guarantee.
