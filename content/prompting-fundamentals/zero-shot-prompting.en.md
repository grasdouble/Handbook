
Start with the support-ticket task from the previous lesson. The message is: “The dashboard is clear, but exporting my invoices gives an error.” You want one of four labels, but you have not shown the model any ticket-and-answer pairs.

That approach is **zero-shot prompting**: ask the model to perform a task with instructions and task input, but without a worked example. “Zero-shot” does not mean “no context.” You still provide the ticket and define any rules the model needs. [Google’s prompting strategies](https://ai.google.dev/gemini-api/docs/prompting-strategies) distinguish this from prompting with examples.

## Try it without examples

```text
Classify the support ticket as Bug, Billing, Question, or Praise.
Bug = a product feature fails; Billing = a charge or payment problem;
Question = a request for information without a reported problem;
Praise = positive feedback without a request or problem.
If a product failure is reported, choose Bug even if the message also
includes praise. Do not infer facts that are not in the ticket.
Return only one label: Bug, Billing, Question, or Praise.

Ticket: “The dashboard is clear, but exporting my invoices gives an error.”
```

The checkable expected output is `Bug`: the ticket reports a product function failing. There is no demonstration pair in the prompt. The instructions define what the labels mean, and the final ticket is the input to classify. Keeping those roles clear makes it easier to tell whether a later example actually helps.

Zero-shot is a sensible first attempt when the task and categories are familiar and can be stated plainly. It is also easier to inspect: if the result is wrong, you can revise a rule or add missing context without wondering whether an example introduced a pattern you did not intend. Clear constraints and explicit instructions are recommended in [OpenAI’s guide](https://developers.openai.com/api/docs/guides/prompt-engineering).

## Check the boundary, not just the easy case

Before adding an example, try a second ticket with a known answer. For instance, “Does the basic plan include SSO?” should produce `Question`, not a paragraph or an invented answer about the plan. A request for information is not the same as a reported defect. If your model gives another format, tighten the output instruction. If your team uses different category definitions, include them in the prompt rather than assuming a demonstration will explain them.

Zero-shot may be enough for a clear, repeatable task. It becomes less reliable when a team-specific label or subtle boundary is hard to explain. In that case, first make the decision rule explicit. If the rule is clear but the desired pattern or format still does not come through, try one clean worked example. For recurring edge cases, a few varied examples may be more informative than repeated wording changes. Test any revision on new messages; a prompt that handles one example is not evidence that it handles every ticket.

## Key takeaways

- Zero-shot uses instructions and task input, with no worked examples.
- “No examples” does not mean “no context”: define labels and output.
- Check a new known case before deciding whether examples are needed.
