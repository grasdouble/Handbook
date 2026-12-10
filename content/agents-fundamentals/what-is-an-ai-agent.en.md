This lesson helps you decide whether a support task needs an AI agent or a simpler fixed workflow. We will follow an internal assistant that reads dated sign-in documentation and a synthetic ticket, then drafts advice for a person to review.

## Recognize the loop

An AI agent is a model-driven loop: the model observes the current state, proposes a next step, and uses the result to decide what to do next. A tool-enabled chat that answers once without acting is not necessarily an agent. Nor is every multi-step process agentic: a workflow can follow a fixed sequence written by a developer. The useful distinction is whether the next action is selected dynamically from the situation.

For the support example, a fixed workflow might always search the sign-in guide, compare the ticket's stated error, and draft a response. An agent could decide whether it needs the account-recovery guide too after seeing the first result. Anthropic's [guide to effective agents](https://www.anthropic.com/engineering/building-effective-agents) discusses the difference between workflows and agents; [OpenAI's runtime guide](https://platform.openai.com/docs/guides/agents/running-agents) describes the model, tool, and result loop.

## Keep actions inside a boundary

The model's proposal is not permission. The application decides which tools exist, checks each request, and runs an approved operation with the user's access. In this lesson the assistant may search a read-only set of dated product documents and read a synthetic ticket. It may return a draft, but it cannot change an account, send a message, or alter a support record. A human confirms any consequential account change through the normal support process.

Give the loop a stopping rule, such as “the cited guide explains the reported error,” and a small action and time budget. If the evidence is missing, sources conflict, or a limit is reached, stop and ask a person rather than inventing a next step. Record the question, selected tool, result identifiers, and stop reason so a reviewer can reconstruct the run. OpenAI's [observability guide](https://platform.openai.com/docs/guides/agents/integrations-observability) and [approval guidance](https://platform.openai.com/docs/guides/agents/guardrails-approvals) cover these operational concerns.

## Choose the simplest shape

Use a regular workflow when the same known steps work each time, when timing must be predictable, or when even a draft cannot be reviewed. Use an agent only when the next useful read depends on evidence just returned. Start with one narrow objective and read-only tools; expand only when an evaluation shows a real need.

For example, “find the dated sign-in guidance that matches this synthetic ticket and draft a cited reply” is bounded. “Resolve all sign-in problems” is not: it hides identity checks, account changes, and uncertain outcomes. Separate those decisions for a qualified human. A useful review question is whether every possible next step is understandable, authorized, and reversible before the model asks for it.

## Key takeaways

- An agent chooses steps in a model-driven loop; a workflow follows a fixed path.
- Tools and stopping rules, not a prompt, define the boundary.
- Start with read-only evidence and a human-reviewed draft.
