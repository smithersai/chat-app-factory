import { chromium } from "playwright"
import { pathToFileURL } from "node:url"
import { resolve } from "node:path"
import assert from "node:assert/strict"
const { listen } = await import(pathToFileURL(resolve("src/server.mjs")).href)
const server = await listen(),
  url = "http://127.0.0.1:" + server.address().port
let browser
try {
  browser = await chromium.launch()
  const page = await browser.newPage({ viewport: { width: 1350, height: 930 } })
  const errors = []
  page.on("pageerror", (err) => errors.push(err.message))
  page.setDefaultTimeout(4500)
  await page.route("**/*", (route) =>
    route
      .request()
      .url()
      .startsWith(url + "/")
      ? route.continue()
      : route.abort(),
  )
  const click = (name) => page.getByRole("button", { name, exact: true }).last().click()
  const draft = page.getByRole("textbox", { name: "Message" })
  const send = async (value) => {
    await draft.fill(value)
    await draft.press("Enter")
  }
  await page.goto(url)
  await page.locator(".bar-row").first().waitFor()
  if (process.argv[2]) await page.screenshot({ path: process.argv[2] + "/chat.png" })
  await send("Compare active users: West 4, East 11")
  await page.getByText("active users", { exact: true }).waitFor()
  await click("Sort by value")
  await click("Expand view")
  assert.match(page.url(), /#view\//)
  assert.equal(await page.locator("#focus .bar-row span").first().innerText(), "East")
  await click("Table")
  await page.reload()
  await page.locator("#focus table").waitFor()
  if (process.argv[2]) await page.screenshot({ path: process.argv[2] + "/expanded.png" })
  await page.keyboard.press("Escape")
  await page.locator("#timeline table").waitFor()
  await send("Plan trip: Book; <img src=x onerror=alert(1)>")
  await page.getByRole("checkbox", { name: "Book" }).check()
  assert.equal(await page.locator("img").count(), 0)
  await click("Expand view")
  await page.setViewportSize({ width: 360, height: 744 })
  assert(await page.getByRole("checkbox", { name: "Book" }).isChecked())
  assert(await page.evaluate(() => document.body.scrollWidth <= innerWidth))
  await click("Restore to chat")
  await draft.fill("keep this draft")
  await page.reload()
  await page.waitForFunction(() => document.getElementById("draft").value === "keep this draft")
  await click("Conversations")
  await click("New chat")
  assert.equal(await draft.inputValue(), "")
  await page.route("**/ask", (route) => route.abort())
  await send("/help")
  await page.getByText(/Couldn’t run/).waitFor()
  assert.equal(await draft.inputValue(), "/help")
  assert.deepEqual(errors, [])
} finally {
  await browser?.close()
  server.close()
}
