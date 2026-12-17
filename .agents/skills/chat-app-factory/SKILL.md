---
name: chat-app-factory
description: Generate and customize a local chat app with Smithers workflow replies, interactive cards and maximized views. Use for new chat products, workflows, data views, UI decisions and replay checks in this repo.
metadata:
  version: "1.0.0"
---

Read [the author guide](../../../docs/author.md). Use Node 24 and Bun 1.4.5. Run `bun install --frozen-lockfile --ignore-scripts`, `bun run compile` and `node_modules/.bin/playwright install chromium --only-shell` if the matching browser is missing.

Copy products/default.json to products/my-app.json. Use `--product products/my-app.json` for every factory command. Keep the user’s choices. For branding and suggestions edit settings. For urgent-first checklists use `--choice plan=priority`. For a new workflow define data and interaction invariants in prompts/contracts.md, a feature prompt and tests, then update the workflow registry, client and independent browser checks as needed. Keep local data inert and use one view ID for both sizes. Preserve drafts, focus, URL, reload and back navigation. Do not inject arbitrary model HTML.

Follow the packet loop for misses. Run `node factory.mjs plan`, `bun run test` and `node factory.mjs ci`. Check sorted charts, shared checklist state, keyboard restoration and the requested behavior on desktop and mobile. Use `node factory.mjs start --port 4180` on a free, stable port for local use. Repeat any choice or custom reviewed record flags. Report the URL, actual checks, replay counts and limits. Do not imply that a paid chat model or remote sync is enabled.
