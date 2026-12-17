# Accessible shell

One minimal document for both sizes. Use landmarks, real buttons, status announcements, a composer and an independent focus area. Everything stays inside the conversation.
## Tests first
Read public/index.html and check controls, labels, duplicate IDs, script and stylesheet paths. Reject inline handlers and external resources.
## Implementation
Write public/index.html. #app contains aside with #brand, #new, #threads, #clear, and main with header (#menu,#threadTitle), #timeline, #status, #examples and form #composer containing textarea #draft and submit #send. Add hidden #focus beside #app. Load /app.css and /chat.mjs as module. Use inline SVG for a distinctive geometric brand mark, new chat and send icons. No inline scripts. Provide accessible names.
