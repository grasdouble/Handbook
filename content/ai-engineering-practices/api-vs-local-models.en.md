The team is deciding between a hosted API and local inference for its support assistant. Instead of repeating the [comparison of licenses and hosting models](/en/llm-evaluation-limits/open-source-vs-proprietary-models/), this lesson shows how to design a trial that helps you choose where to run a workflow you have already defined.

## Set the criteria before the trial

Describe the workflow: given a synthetic ticket and the same dated excerpts, the assistant generates a draft for staff review. Define what makes the draft usable: it should cite the right source and avoid inventing a cause. Set an acceptable response time during a traffic spike and any hard constraints, such as the need to run without internet access. An option that fails a hard constraint is out, even if it is fast.

## Replay the same traffic on both options

Use the same batch of short and long tickets, the same output limit, and the same concurrency profiles. If both options offer the same model and version, you can better isolate the effect of hosting. If not, record that the trial compares two complete configurations: a difference in quality or speed cannot be attributed to hosting alone. Either way, score the drafts against the same criteria.

Measure the time from request to finished draft and track the failure rate. Separate cold runs, when the local model must load, from warm runs. At peak load, examine the slowest requests and those that exceeded the deadline: a good average is not enough for a shift handoff. The [Ollama](https://docs.ollama.com/) and [vLLM](https://docs.vllm.ai/) documentation can help you set up a representative local environment.

## Test what could reverse the decision

If offline operation is essential, disconnect the trial environment from the external network and check that the whole workflow still works, not just the model. A remote document search alone can break the workflow. Also check what happens when the model is unavailable: the ticket remains readable, no draft is shown, and the team can continue without the assistant.

In the decision record, distinguish results from assumptions. For example, a cost calculated during a simulated spike does not by itself predict monthly spending. Record the traffic tested, the configuration, and what would warrant running the trial again.

## Key takeaways

- Set hard constraints and acceptance thresholds before measuring.
- Compare the same workflow under the same load and separate hosting from model choice.
- Verify offline and degraded behavior when the decision depends on it.
