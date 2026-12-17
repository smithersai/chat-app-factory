# Compare a named series

compare(text) returns a chart reply for “Compare signups: North 18, West 9” or “/compare North 3, West 7”. Parse a title before a colon and signed-free decimal counts after each label. Keep the order. Explain invalid input with a text reply. Never silently drop rows.
## Tests first
Check two multi-word labels, decimals, zeros, invalid numbers, too many items. Verify the summary mentions the total.
## Implementation
Export compare from src/compare.mjs. Import reply from ./contracts.mjs. Use the default title Comparison. Summarize the total and largest contributor in one useful short sentence.
