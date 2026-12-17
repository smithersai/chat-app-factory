# Turn a message into tasks

plan(text) converts “Plan a launch: Review; Ship” or “/plan One; Two” to an editable plan reply. Respect semicolon-separated labels and keep order. Reject missing steps and over 32 items with a short explanatory text reply.
## Tests first
Check whitespace, a title, a single task, initial open state, excessive rows and empty input.
## Implementation
Export plan from src/plan.mjs. Use reply from ./contracts.mjs. Default title Checklist. Include an actionable summary.
