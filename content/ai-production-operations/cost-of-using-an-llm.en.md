A support assistant summarizes a sign-in ticket so a person can take over the case. Before promising a monthly budget, estimate the cost of one summary. You can then adjust that estimate for real traffic and any additional calls the workflow makes.

## Count the billable tokens

A token is a piece of text counted by the model. Input tokens include the instruction, the ticket, and any documentation excerpts sent with it. Output tokens are what the model generates. Check what the provider counts in each category: some models also bill reasoning tokens or distinguish ordinary input from cached input.

To count input, use the [provider’s token counter](https://docs.anthropic.com/en/docs/build-with-claude/token-counting) or inspect the API usage returned for a few synthetic cases. To estimate output, measure summaries of different lengths rather than treating the maximum limit as though every response reaches it.

## Calculate one request, then one month

Use an **illustrative** price of USD 1 per million input tokens and USD 4 per million output tokens. For a ticket that uses 800 input tokens and 200 output tokens:

- Input: 800 ÷ 1,000,000 × USD 1 = USD 0.0008.
- Output: 200 ÷ 1,000,000 × USD 4 = USD 0.0008.
- Total: USD 0.0016 per summary, or USD 48 for 30,000 summaries of this kind.

Repeat the calculation with 400 output tokens. You should get USD 0.0024 per summary, or USD 72 at the same volume. Traffic is unchanged; response length alone explains the difference. Use your model’s [published prices](https://developers.openai.com/api/docs/pricing) for a real estimate and keep the units visible in the calculation.

## Budget for the entire workflow

If 5% of the 30,000 requests each require a retry billed at the same rate, add 1,500 calls: the first scenario rises from USD 48 to USD 50.40. A fallback model may have a different price. Also account for embedding-based indexing, separately billed tools, or reserved machine time if you self-host, even when the machines are waiting for traffic.

Estimate a short case, a typical case, and a long case. Present a range and compare it with actual usage later. That lets you identify whether the difference comes from traffic, calls per ticket, or request size instead of changing models without knowing which cost you are fixing.

## Key takeaways

- Apply input and output prices separately, using the correct units.
- Multiply by billed calls, not just by the number of tickets.
- Keep indexing, tool, and hosting costs separate from the cost of one generation.
