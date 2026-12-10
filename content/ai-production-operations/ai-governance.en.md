A team wants to roll out an assistant that drafts sign-in ticket summaries. The pilot works, but who can approve a wider rollout, decide which data it may see, and stop the feature after an incident? **AI governance** assigns those decisions to named people and records the evidence they use. This lesson shows how to write one reviewable release decision.

## Define the use and its limits

Write down the purpose and the boundary in one sentence: “Draft summaries of sign-in tickets already visible to pilot support staff; never send replies or modify accounts.” Record the approved data classes, model configuration, and staff group. The product owner is accountable for the use case and its impact; the designated security and privacy reviewers check that its controls match the risks. Name an operator who can pause the feature and a person who can authorize resumption.

Internal approval does not replace external obligations. The [EU AI Act](https://eur-lex.europa.eu/eli/reg/2024/1689/oj/eng) sets different obligations depending on factors such as the system’s use and the organization’s role. The [NIST AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework) is a voluntary framework for organizing risk work. Determine what applies before release rather than assuming one review covers every requirement.

## Approve against evidence

Agree on acceptance criteria before the rollout. Verify that staff can see only authorized synthetic tickets and that reviewers can identify summaries that invent a cause. Record the model and prompt versions, the evaluation set version, the results, the review date, and the name of the approver. Store links to the evidence instead of copying raw ticket data into the decision record. The [NIST generative AI profile](https://doi.org/10.6028/NIST.AI.600-1) gives more examples of documentation and monitoring practices.

## Decide when approval stops applying

Plan a review date and specific triggers. An endpoint change that alters data retention, or a move from drafting to sending, changes what was approved. Pause that rollout until the right owners review the new scope. For the existing version, rehearse disabling summaries without taking the ticket workspace down, and record who communicates the pause and when it can be lifted.

As a quick exercise, ask a teammate to find the approved model version and identify who can stop the pilot using only the release record. If they need to ask the developer who launched it, the record does not yet support the decision it describes.

## Key takeaways

- Name the decision owners and define the permitted use before release.
- Record versioned evidence for the approval without duplicating private data.
- Define review triggers and rehearse stopping the feature.
