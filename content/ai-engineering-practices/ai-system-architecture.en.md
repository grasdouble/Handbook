Use this lesson to distinguish the system boundary from the architecture inside one application. The example is an internal sign-in support assistant: it reads a dated product guide and a synthetic, read-only ticket, drafts a response, and leaves consequential changes to a human.

## Draw both boundaries

System architecture describes how the product fits among people and external dependencies: staff, identity and access controls, approved documentation, a model provider or local model service, and the existing process for resolving tickets. It makes data ownership, trust boundaries, and failure responsibilities visible. Application architecture describes the components within your product: request handling, retrieval, model adaptation, output validation, and the review interface. A system diagram that names only internal services misses policy and ownership; an application diagram that hides internal components cannot guide implementation.

For the support assistant, keep the ticket connector read-only and use a synthetic fixture such as `TKT-SYN-014`. A fictional guide titled “Sign-in recovery guide, 2026-10-01” makes source freshness testable without involving customer records. Redact names, email addresses, authentication tokens, and account identifiers before constructing model context. The application—not the model—enforces staff authorization and decides what can be shown.

## Trace a request across the system

A small request flow is enough to expose important ownership. The model proposes text; application code validates it; staff decide whether to use it. The model has no credential-reset or account-editing capability. If a staff member later needs a consequential change, they use the existing authorized workflow and confirm the exact change themselves.

```mermaid
sequenceDiagram
    participant Staff
    participant App as Support application
    participant Docs as Dated product docs
    participant Model as Model service
    Staff->>App: Submit synthetic sign-in ticket
    App->>Docs: Read approved guide
    Docs-->>App: Guide text and revision date
    App->>Model: Send redacted context for a draft
    Model-->>App: Return draft and cited source
    App-->>Staff: Show draft for review
    Staff->>App: Accept or edit the reply
```
Caption: The application retrieves approved context and presents a draft; staff retain the decision.

## Design for partial failure

Specify what each boundary does when a dependency is unavailable. If the guide cannot be retrieved, show that the assistant lacks a source and route the ticket to the documented manual process. If the model is unavailable or returns an invalid response, do not fabricate a fallback answer. Keep retries bounded and avoid resubmitting sensitive text unnecessarily. When portability is required, a gateway such as [LiteLLM](https://docs.litellm.ai/) can isolate request formats; it does not replace application authorization. Likewise, a local model changes who operates the serving infrastructure, not who owns consent or review.

Review the diagram with product, security, and operations colleagues. Ask who may access the ticket, what leaves the application boundary, which component stores the guide revision, and who can disable drafts. These questions turn architecture into a responsibility map rather than a list of fashionable services. For further reading, Microsoft’s [agent architecture](https://learn.microsoft.com/en-us/agents/architecture/components-of-agent-architecture) and the [OWASP LLM Top 10](https://genai.owasp.org/llm-top-10/) help frame component boundaries and untrusted-input risks.

## Key takeaways

- System architecture maps people, policies, and external dependencies; application architecture maps internal product components.
- Keep the model on the draft side of the trust boundary.
- Define a safe manual path for missing sources and unavailable dependencies.