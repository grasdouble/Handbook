
Imagine your support team receives this message: “The dashboard is clear, but exporting my invoices gives an error.” You type “Classify this ticket” and get a paragraph, an unfamiliar category, or both. The model was not being difficult; the request left important choices unstated.

A **prompt** is the input you give a language model—the AI system that generates a response. It can contain instructions, information to work on, and, when useful, examples of the result you want. Think of it as a brief: the clearer the brief, the less the model has to guess. [OpenAI’s prompting guide](https://platform.openai.com/docs/guides/prompt-engineering) recommends stating the task and desired response clearly.

## From a vague request to a usable prompt

“Classify this ticket” names a task, but not the available categories or how the answer should look. A more useful version adds those instructions:

```text
Classify this support ticket as Bug, Billing, Question, or Praise.
Bug = a product feature fails; Billing = a charge or payment problem;
Question = a request for information without a reported problem;
Praise = positive feedback without a request or problem.
Return only one label.

Ticket: “The dashboard is clear, but exporting my invoices gives an error.”
```

The ticket is the **input** to classify. It is not a worked example: no desired answer has been paired with it in advance. The prompt asks for a label and restricts the answer’s form. In later lessons, we will add example input-and-answer pairs only when an instruction by itself leaves too much room for interpretation.

## What belongs in the brief

A good prompt often states the **task** (what to do), **context** (facts or audience that matter), **constraints** (limits such as length or rules), and **output** (the shape of the response). You do not need four labeled sections every time. Include the details that would change a correct answer. If the labels have precise meanings, define them; if a teammate must paste the result into a tool, specify the exact format.

Instructions guide the model but do not guarantee a correct answer. A prompt cannot provide a policy, ticket history, or source text that you have not supplied, and an ambiguous task may still have more than one reasonable interpretation. [Anthropic’s overview](https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview) notes that not every problem is best solved by rewriting a prompt; sometimes the model or tool is the wrong fit.

Try the revised prompt above with the quoted ticket. A checkable response is exactly `Bug`, because the ticket reports a product function failing. If the model returns a sentence or another label, first check whether the allowed outputs and rule were explicit enough; do not assume that adding more adjectives will fix it.

## Key takeaways

- A prompt is a brief that can include instructions, task input, and optional examples.
- Name the task and the response form instead of relying on the model to infer them.
- Instructions guide behavior; they cannot supply missing facts or ensure correctness.
