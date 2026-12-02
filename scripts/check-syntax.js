import { readdirSync } from "node:fs";
import { join } from "node:path";
import { spawnSync } from "node:child_process";

const files = ["server.js", "config.js", "grammar-quality.js"];
function walk(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) walk(path);
    else if (entry.isFile() && entry.name.endsWith(".js")) files.push(path);
  }
}
walk("js");
walk("scripts");
let failed = false;
for (const file of [...new Set(files)]) {
  const result = spawnSync(process.execPath, ["--check", file], { encoding: "utf8" });
  if (result.status !== 0) { failed = true; process.stderr.write(`${file}\n${result.stderr}`); }
}
if (failed) process.exit(1);
console.log(`Syntax check passed: ${new Set(files).size} JavaScript files.`);
