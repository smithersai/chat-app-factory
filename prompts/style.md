# Fieldwork design system

A warm editorial workbench. Quiet neutral sidebar, ink typography, violet accent and a striking, spacious interactive chart. Preserve a readable centered column, native controls, strong focus rings, comfortable hit targets, mobile drawer and immersive expanded view. Use one accent variable --accent. No remote assets. Long labels and values must stay readable on a 320px phone, including in the expanded chart. Preserve room for the bar on each row. Use clear keyboard focus for the composer and selected conversation. Leave room at the bottom for device safe areas. Animate the mobile drawer only when motion is welcome.
## Tests first
Check responsive rules and accessibility essentials such as focus and reduced motion. Check compact chart rows, keyboard focus on the composer, responsive inputs and support for safe areas. The independent browser suite checks actual interactions.
## Implementation
Write public/app.css. Style #app with aside and main, #threads, #new, #clear, header, #menu, #threadTitle, #timeline, .intro, .question, .answer, .byline, .card, .card-head, .tools, .bar-row with label .track containing .fill and value, .task, .progress, table, #composer, #draft, #send, #examples and #focus. body.drawer shows mobile navigation, body.expanded presents #focus only. Use [hidden]. No remote fonts.
