
When a prompt keeps missing the mark, adding more words is not always the fix. First find what the model had to guess. The [OpenAI](https://platform.openai.com/docs/guides/prompt-engineering), [Gemini](https://ai.google.dev/gemini-api/docs/prompting-strategies), and [Azure](https://learn.microsoft.com/en-us/azure/ai-services/openai/concepts/prompt-engineering) guides all recommend making the task and relevant context explicit.

Use the support-ticket classifier from the earlier lessons as a diagnostic. Your goal is one label: `Bug`, `Billing`, `Question`, or `Praise`.

## Fix the missing decision

- **Vague task:** “Look at this ticket.” Replace it with an action: “Classify this ticket.”
- **Unclear categories:** A model cannot know your team’s meaning of “urgent” or “problem.” Define each allowed label briefly.
- **Missing context:** Include the ticket text and any rule needed to interpret it. Do not expect the model to know your internal policy.
- **Unusable output:** If a workflow expects one label, say “Return only one label.” If you need a reason too, ask for a fixed two-field format.
- **Several jobs at once:** “Classify, summarize, apologize, and draft a reply” combines distinct tasks. Start with classification; request the next step separately if needed.

Here is a compact revision with a testable target:

```text
Classify the support ticket as Bug, Billing, Question, or Praise.
Bug means a product feature fails; Billing means a charge or payment issue;
Question means a request for information; Praise means positive feedback
without a reported problem or request.
If the ticket reports a product failure, choose Bug even if it includes praise.
Return only one label. Do not infer facts.

Ticket: “The dashboard is clear, but exporting invoices gives an error.”
```

The expected label is `Bug`. If the response is a paragraph, the output constraint may be missing or ignored. If it says `Praise`, the priority rule needs to be clearer. That is more useful feedback than simply asking the model to “try again.”

## Do not patch forever

Instructions and examples do different jobs. Instructions state the task and decision rules. A worked example pairs a sample input with its intended output, which can demonstrate a format or boundary. Adding examples will not reliably repair a contradictory rule; fix the rule first. If instructions are already clear but the model repeatedly misses the same pattern, a representative example may help. Keep examples consistent and do not treat them as proof that the next answer will be right.

After one or two revisions, test the prompt on a different ticket with a known answer. If it still fails, reconsider whether the categories, source information, model, or tool fit the task. [Anthropic’s prompting guidance](https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/claude-prompting-best-practices) recommends setting success criteria and evaluating rather than tuning blindly.

## Key takeaways

- Diagnose what the model had to guess: task, context, rule, or output.
- Keep instructions separate from input data and worked examples.
- Make a small revision, then check it on a new, known case.
