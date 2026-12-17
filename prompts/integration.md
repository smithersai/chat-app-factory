# Local chat server

Boot from an empty workspace. Serve only named browser resources and settings. Limit requests, validate JSON, bind IPv4 loopback, reject foreign origins and host headers, no telemetry. Return a real workflow result per POST. Do not serve raw agent code from the server directory.
## Tests first
Use node:test and fetch to run the real ephemeral server, assert a chart response, static content, errors, origin denial and unknown routes. Close after testing.
## Implementation
Export listen(port=0) from src/server.mjs resolving a listening node:http Server. Import ask from ./workflow.js. GET /, /chat.mjs, /session.mjs, /view.mjs, /app.css from ../public and /settings.json from ../settings.json. POST /ask JSON {text} returns await ask(text). Cap 16 KiB. Require 127.0.0.1 origin if present. Set restrictive CSP permitting local modules and CSS including style attributes, and nosniff. Never return error internals.
