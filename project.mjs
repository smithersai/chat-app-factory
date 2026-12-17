import { execFile } from "node:child_process"
import { writeFileSync, copyFileSync, readdirSync } from "node:fs"
import { join, resolve } from "node:path"
import { pathToFileURL } from "node:url"
import { promisify } from "node:util"

const run = promisify(execFile)
export function gates(cwd, product, launch) {
  const invoke = async (command, args) => {
    try {
      return (
        await run(command, args, {
          cwd,
          env: { PATH: process.env.PATH, HOME: process.env.HOME },
          timeout: 60000,
        })
      ).stdout
    } catch (e) {
      throw Error((e.stdout + " " + e.stderr).slice(-2300))
    }
  }
  return {
    async compile() {
      writeFileSync(
        join(cwd, "tsconfig.json"),
        JSON.stringify({
          compilerOptions: {
            target: "ES2022",
            module: "NodeNext",
            moduleResolution: "NodeNext",
            strict: false,
            skipLibCheck: true,
            types: [],
            rootDir: "src",
            outDir: "build",
            noEmitOnError: true,
          },
          include: ["src/*.vibe"],
        }),
        { flag: "wx" },
      )
      await invoke(resolve("node_modules/.bin/vibelang"), ["-p", "tsconfig.json"])
      copyFileSync(join(cwd, "build/workflow.js"), join(cwd, "src/workflow.js"))
      return true
    },
    async unit() {
      const files = readdirSync(join(cwd, "tests")).map((x) => "tests/" + x)
      const text = await invoke(process.execPath, ["--test", "--test-reporter=tap", ...files])
      const count = Number(text.match(/# pass (\d+)/)?.[1] ?? 0)
      if (count < files.length || !text.includes("# skipped 0")) throw Error("Incomplete test coverage")
      return count
    },
    ...(launch
      ? {}
      : {
          async browser() {
            await invoke(process.execPath, [resolve("checks/browser.mjs")])
            return true
          },
        }),
  }
}
export async function start(dir, port) {
  const { listen } = await import(pathToFileURL(join(dir, "src/server.mjs")).href)
  const server = await listen(port)
  console.log("http://127.0.0.1:" + server.address().port + "/")
}
