Continuous evaluation is the operating cadence for checks already chosen and calibrated—not another way to design rubrics or tests. When a support assistant’s prompt, model, retrieval configuration, or dated guide changes, rerun the relevant existing checks against the accepted baseline. For methods to select and validate automated checks, see [Automated LLM evaluation](https://handbook.grasdouble.fr/en/llm-evaluation-limits/automated-llm-evaluation/).

## Choose when to rerun the existing checks

Rerun after changes that can alter behavior: a prompt or model/provider update; changes to retrieval, indexing, policy, or dated source material; or code changes to preprocessing or response assembly. Map each trigger to the smallest relevant existing check, expanding to the full suite when several components or shared behavior change. A planned periodic run can also check for drift when no single change explains it.

Operational monitoring gives signals, not quality verdicts: for example, rising retrieval failures, a new mix of question types, repeated staff corrections, or an incident. Record the affected time window and slice, then use that signal to select which existing checks to rerun. Keep metric alerts separate from evaluation results; a dashboard trend alone cannot establish that answers are worse.

## Compare a run with the accepted baseline

Compare each run with the last accepted baseline using the same cases and comparable configuration. Record the model, prompt, retrieval/index, source, and case-set revisions so that a score change has context. Inspect changed failures by relevant slices—such as language, question family, or guide revision—and verify whether the effect persists before deciding. Agree locally who can hold a release, accept a bounded regression, or require more evidence; there is no universal threshold.

```mermaid
flowchart LR
    Change[Product change or monitoring signal] --> Checks[Run the relevant existing checks]
    Checks --> Compare[Compare with accepted baseline]
    Compare --> Triage{Regression confirmed?}
    Triage -- No --> Record[Record result and disposition]
    Triage -- Yes --> Owner[Assign impact and owner]
    Owner --> Hold[Before release: hold candidate]
    Owner --> Live[After release: contain, mitigate, or roll back]
```
Caption: Existing checks are rerun when changes or operational signals warrant them; confirmed regressions receive an owner and disposition.

## Keep the loop continuous

After rollout, use monitoring, staff feedback, and incidents as triggers for focused checks; they do not replace them. Add production-derived examples only after privacy review and removal or transformation of identifiers and sensitive details, with access and retention controls; never copy raw tickets into evaluation stores. Keep a frozen regression set for comparisons and maintain a separate rotating sample of reviewed recent cases. Check that the combined cases still represent languages, question types, and source revisions rather than only the latest incident. Log versions, failures, owner, and disposition. If a live regression is confirmed, contain impact, pause or roll back the affected change, or route work through the documented manual process.

## Key takeaways

- Rerun existing checks after relevant changes or signals; scope each run to the behavior that may have changed.
- Keep frozen comparisons alongside privacy-reviewed, representative recent cases.
- Inspect regressions against the accepted baseline and assign an owner plus a hold, mitigation, or rollback disposition.