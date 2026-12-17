# Durable local conversations

Keep {threads,active} where each thread has id, title, turns and draft. Each turn has id, question, executionId, flow, reply and mode. Preserve state in browser storage, isolate conversations and keep a stable view ID across navigation. Do not persist secrets elsewhere.
## Tests first
Test restoration, corrupt storage, two simultaneous conversations, draft isolation, changing chart mode, plan completion and invalid view IDs in Node with a memory store.
## Implementation
Export open(store,namespace) from public/session.mjs returning {state,current(),create(),select(id),draft(text),append(threadId,question,result),change(id,event,index),find(id),clear()}. create selects a new thread. append returns a turn with id=executionId and mode chart. change supports toggle, sort, table and chart. Save after each edit. clear deletes the active thread only and makes one if needed. Restore only valid data and expose write failures. No DOM.
