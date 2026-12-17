import { test } from "node:test"
import assert from "node:assert/strict"
import { readFileSync, writeFileSync, cpSync, mkdirSync, mkdtempSync, rmSync } from "node:fs"
import { join, resolve } from "node:path"
import { previewSteps, runFactory } from "../factory/engine.mjs"
import { authorSettings } from "../factory/prompts.mjs"
import { currentBundle } from "../factory/bundle.mjs"
import configured from "../products/default.json" with { type: "json" }
// Exercise the recorded baseline independently of personal settings and choices.
const records = JSON.parse(readFileSync("records/manifest.json", "utf8"))
const config = Object.values(records.entries).find((e) => e.stepId === "rules")
const product = {
  ...configured,
  choices: {},
  settings: JSON.parse(readFileSync("records/blobs/" + config.outputs[0].sha256, "utf8")),
}
const settings = {
  product,
  author: authorSettings({}),
  seedDir: "records",
  expectedSeedDigest: readFileSync("records.sha256", "utf8").trim(),
}
function scratch(t) {
  mkdirSync(".vibe", { recursive: true })
  const dir = mkdtempSync(resolve(".vibe", "test-"))
  t.after(() => rmSync(dir, { recursive: true, force: true }))
  return dir
}
test("fresh verified replay and config-only invalidation", async (t) => {
  assert(currentBundle())
  const dir = scratch(t),
    report = await runFactory({ ...settings, outDir: join(dir, "one") })
  assert.equal(report.misses, 0)
  assert.equal(report.hits, Object.keys(product.files).length * 3 + 1)
  assert.equal(report.hits, report.journaledEvidenceCount)
  const other = await runFactory({
    ...settings,
    outDir: join(dir, "two"),
    product: { ...product, settings: { ...product.settings, name: "Variant" } },
  })
  assert.deepEqual(
    other.steps.filter((s) => s.cache === "miss").map((s) => s.stepId),
    ["rules"],
  )
  assert.equal(other.files[product.files.integration], report.files[product.files.integration])
  await assert.rejects(runFactory({ ...settings, outDir: join(dir, "one") }), /EEXIST/)
})
test("empty builds require answers and changing stored bytes blocks replay", async (t) => {
  const dir = scratch(t)
  const rows = await previewSteps({ ...settings, seedDir: join(dir, "empty"), expectedSeedDigest: null })
  assert.deepEqual(
    rows.filter((s) => s.status === "author").map((s) => s.id),
    ["contracts-test"],
  )
  const copy = join(dir, "records")
  cpSync(settings.seedDir, copy, { recursive: true })
  const manifest = JSON.parse(readFileSync(join(copy, "manifest.json")))
  const record = Object.values(manifest.entries)[0]
  writeFileSync(join(copy, "blobs", record.outputs[0].sha256), "changed")
  await assert.rejects(
    runFactory({ ...settings, seedDir: copy, outDir: join(dir, "tamper") }),
    /digest|tamper|mismatch/i,
  )
})
test("priority changes only its own requirements, tests and source", async () => {
  const rows = await previewSteps(settings)
  const other = await previewSteps({ ...settings, product: { ...product, choices: { plan: "priority" } } })
  assert.deepEqual(
    other.filter((s, i) => s.stepKey !== rows[i].stepKey).map((s) => s.id),
    ["plan-doc", "plan-test", "plan"],
  )
  assert(other.every((s) => s.status === "reuse"))
})
