> Read [.agents/skills/chat-app-factory/SKILL.md](.agents/skills/chat-app-factory/SKILL.md). Build me a local chat workspace called Launch Desk. Give urgent tasks priority, let me compare launch metrics, and verify both inline and expanded views. Start it and give me the URL.

# Chat App Factory

A conversation is the workspace. Each message runs a Smithers workflow. The reply can be text, a sortable chart, a table or a checklist. Expand a result, work in it, then press Escape to return to the same conversation. Drafts and view state stay in this browser.

![Fieldwork comparison inside chat](docs/chat.png)

## Try it

Use Node 24 and Bun 1.4.5.

```sh
bun install --frozen-lockfile --ignore-scripts
bun run compile
node factory.mjs start --port 4180 --choice plan=priority
```

Try `Compare orders: East 47, West 81, North 60` and `Plan launch: Write; !Test; Ship`. Select **Table**, expand the view and reload. Keep the same port for browser storage.

![The same interactive result expanded as a table](docs/expanded.png)

## Make your own

Edit [settings](products/default.json), [feature briefs](prompts) and [design choices](prompts/choices). [Smithers](Factory.vibe) materializes the selected files in an empty directory. A priority change replaces only the plan brief, its test and implementation. Both variants have recorded answers. [Author new behavior](docs/author.md) when a key changes.

```sh
node_modules/.bin/playwright install chromium --only-shell
bun run test
node factory.mjs ci
```

This example uses deterministic local workflows and registered views. It uses no hosted model, account, sync service or remote data. It follows [Smithers FE-9](https://github.com/smithersai/smithers/blob/a8c6335b5452bbd867a6c5fda86054433937dfb2/apps/mvp/docs/rulings.md) and the [inline and full-size rendering design](https://github.com/smithersai/smithers/blob/a8c6335b5452bbd867a6c5fda86054433937dfb2/apps/mvp/docs/decisions/0004-agent-ui-codemode-and-rendering.md). [Record provenance](NOTICE.md).
