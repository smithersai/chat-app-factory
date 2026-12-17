# One conversation, one view identity

Follow Smithers FE-9. A reply is a JSON value with kind text, chart or plan, a title, a summary and rows of {label,value}. A plan uses value 0 or 1. Keep one state in the browser across inline, expanded, back, forward and reload. Only registered components render data. Do not accept HTML, scripts, URLs or arbitrary action names from the workflow. Use the platform, no network dependencies or paid calls.

Every server module uses ES modules under src. contracts.mjs exports clean(input) returning trimmed single-line text up to 2000 characters, throwing on non-strings, controls or empty values. reply(kind,title,summary,rows=[]) returns checked data with at most 32 rows, nonnegative finite numeric values, nonempty labels, and no additional fields. Text has no rows. Charts and plans require rows.
## Tests first
Import ../src/contracts.mjs. Reject unsafe inputs, unknown kinds, empty charts and invalid rows. Prove no extra properties cross the boundary.
## Implementation
Implement the validation contract using pure functions. Treat markup-like text literally. Throw TypeError for malformed inputs.
