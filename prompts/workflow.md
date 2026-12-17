# Registered chat workflows

Use real Smithers imports @smthrs/flow Action, Flow and Interpreter, @smthrs/plan Node, @smthrs/engine FlowEngine and effect. Define separate flows for compare, plan and help, scoped to pure, sealed transformations. Select via the first word or slash command. No provider, file or network access. Return a fresh execution ID, actual flow name and typed JSON reply.
## Tests first
Import ask from ../src/workflow.js after VibeLang compilation. Exercise overlapping requests, unique IDs, correct dispatch, unknown messages and malformed input.
## Implementation
Author src/workflow.vibe. Export async ask(text) resolving {executionId,flow,reply}. Import clean,reply,compare,plan from their adjacent .mjs files. Use Action.make and Flow.make, payload {text:Schema.String}, success Schema.Unknown, error Schema.String, body: Node.capture({}, input=>action.call(input)). Bind action.toLayer(payload=>Effect.succeed(...),{implementationVersion:"1"}). Provide Interpreter.layer, FlowEngine.layerMemory, Action.layerImplementations, Flow.layerExecutionIds(Flow.derived), Digest.layerWebCrypto, SecureRandom.layerWebCrypto and FlowEngine.SnapshotBoundary for empty read/write sets. Execute with unique SecureRandom uuidV4. No fabricated response. The text help reply teaches both commands.
