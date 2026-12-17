# One interactive card

Show the same card in the transcript and a focused full-window workspace. Chart includes title, actual total and sortable horizontal bars with listed values or an accessible table. Plan includes a progress bar and native checkboxes. Provide real labeled controls. Do not use innerHTML for user data. Avoid horizontal scroll at 360px.
## Tests first
Use Node and a tiny injected DOM or test pure ordered(turn) on several inputs, including descending sort, immutability and ties.
## Implementation
Export ordered(turn) returning rows optionally sorted descending when turn.sorted and render(turn,full,dispatch) returning a DOM element. dispatch(action,index) takes expand, collapse, sort, table, chart or toggle. Button accessible names Expand view, Restore to chat, Sort by value, Original order, Table, Chart. Use classes card, card-head, tools, bar-row, bar, track, fill, task and progress. Text-only replies render as prose. Use createElement and textContent.
