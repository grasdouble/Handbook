To summarize a sign-in ticket, a support assistant needs the symptom, the steps already tried, and their results. It usually does not need the customer’s email address, an attachment, or an account identifier. This lesson shows how to follow the data, reduce what the assistant receives, and check where the rest might persist.

## Follow the data

Start with a synthetic ticket. Note where the text travels: the form, the application server, any search tool, the model, diagnostic traces, and the displayed response. Ask three questions at each step: who can read it, how long does it remain available, and who can delete it? Logs and backups matter as much as the main request.

An external API adds a boundary: data leaves the environment your team directly controls. Read the terms for the product, account, and features you enable, such as the [OpenAI API data controls](https://platform.openai.com/docs/guides/your-data). A commitment not to use the data for training does not imply no storage or zero retention. Local execution can reduce some transfers, but you still need to protect access, traces, and backups.

## Minimize data before sending it

Instead of forwarding the full free-text field, build an input from facts that matter: “Sign-in failed. Two resets were requested. The emails arrived. The new password was refused.” Leave out unnecessary attachments and do not forward secrets or reset tokens. If the team needs to locate the ticket, keep its reference in the support system when the model does not need it.

Replacing an identifier with a code can reduce disclosure but does not necessarily make a record anonymous. If a lookup table can identify the person again, it may be pseudonymization. Encryption in transit and at rest protects data against some access, but it does not replace deletion or permission to read the data after decryption.

## Check traces too

Send a test ticket with a marked synthetic identifier and a useful symptom. Check that the symptom survives in the summary but the identifier does not appear in model input or ordinary logs. Keep a request identifier and a status code instead. If a diagnostic mode needs more detail, restrict access, enable it only briefly, and define deletion before you use it.

## Key takeaways

- Map access, retention, and deletion at every step, including systems outside the model.
- Send the facts the task needs rather than the entire ticket.
- Verify minimization with a synthetic record; encryption, pseudonymization, and deletion solve different problems.
