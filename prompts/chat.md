# Conversation controller

Provide new chat, persistent history and drafts, quick prompts, keyboard send and Escape to restore from full size. Navigate via #view/ID, preserve the same reply when switching views, and handle reload, browser history and missing views. Do not invent a model. Show real workflow names and clear errors. First visit runs the configured comparison as a labeled example. A new thread starts empty.
## Tests first
Test pure hash parsing exported as viewId(hash) under Node. Guard browser startup. Browser checks independently exercise real interactions.
## Implementation
Write public/chat.mjs. Import open from ./session.mjs and render from ./view.mjs. Fetch /settings.json, POST JSON {text} to /ask returning {flow,executionId,reply}. Use open(localStorage,name) with state.threads, active, current(), create(), select(id), draft(text), append(threadId,question,result), find(id), change(id,event,index), clear(). render(turn,full,dispatch) uses expand,collapse,sort,table,chart,toggle. Use IDs #app aside #brand #new #threads #clear main header #menu #threadTitle #timeline #status #examples form #composer textarea #draft #send and sibling #focus. Classes drawer and expanded on body. Settings name,greeting,accent,example,checklist. No untrusted HTML. Keep drafts on failure, disable repeat sends, use Enter except Shift or IME, preserve scroll and focus.
