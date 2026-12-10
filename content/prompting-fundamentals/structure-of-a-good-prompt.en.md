
When you want a model to classify a support ticket, a one-line request can hide several decisions: which categories count, what evidence matters, and whether you want a label or an explanation. A short structure makes those decisions visible before the model answers.

The [OpenAI prompt guidance](https://developers.openai.com/api/docs/guides/prompt-guidance) recommends making the goal, relevant information, constraints, and expected response clear. A practical template is **task, context, constraints, output**. Treat it as a checklist, not a required ritual; omit a section when it adds nothing.

## Four parts, one clear job

- **Task:** Use an action verb and name the job: classify, summarize, compare, or rewrite.
- **Context:** Supply facts that affect the answer. The model cannot infer your team’s ticket rules from the word “support.”
- **Constraints:** State important boundaries, such as allowed categories or what not to assume.
- **Output:** Say what the result should look like, including whether to include an explanation.

For example, “Classify this ticket” is underspecified. “Return one label” constrains the response, but still does not define the labels. Here is a complete zero-example prompt; the ticket is task input, not a worked example:

```text
Task: Classify the support ticket using one label.
Context: Bug = a product feature fails; Billing = a charge or payment problem;
Question = a request for information without a reported problem;
Praise = positive feedback without a request or problem.
Constraints: If the customer reports a product failure, choose Bug even if
the message also includes praise. Do not infer facts not in the ticket.
Output: Return only Bug, Billing, Question, or Praise.

Ticket: “The dashboard is clear, but exporting my invoices gives an error.”
```

The checkable target is `Bug`: the customer reports a product failure. The praise does not erase it. In this example, the instructions define the rule; there is no earlier ticket paired with a desired answer. That distinction matters: an example can demonstrate a pattern, but it should not be used as a substitute for missing or contradictory instructions.

## Keep only useful structure

Add a role only when a specific perspective changes the job. “Act as an expert” rarely adds a usable rule; “triage tickets for a software support team” may clarify the setting. Likewise, do not request a detailed explanation if another system needs a single label. The [Anthropic best-practices guide](https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/claude-prompting-best-practices) emphasizes clear instructions and criteria for success.

Try removing one line at a time. If removing it makes the expected answer less clear or harder to check, keep it. If not, the shorter prompt is easier to maintain. A neat structure improves clarity, not the truth of missing or inaccurate source information.

## Key takeaways

- Task, context, constraints, and output expose the decisions a model would otherwise guess.
- Define category meanings in instructions; keep the ticket itself separate from demonstrations.
- Use only fields that make the answer more accurate or easier to check.
