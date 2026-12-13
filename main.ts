import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const line =
  "★☆☆☆☆ Owner drains me at 2am on impulse buys, funds apps unopened since spring, and volunteered me for round-up savings I never agreed to. Would not be carried again.";

if (line.includes("\r") || line.includes("\n")) {
  throw new Error("line must be a single line");
}
if (line !== line.trim()) {
  throw new Error("line must be trimmed");
}
if (line.length < 1 || line.length > 199) {
  throw new Error(`line must be 1..199 characters, got ${line.length}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
await mkdir(outputDir, { recursive: true });
await writeFile(join(outputDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
console.log(`${line.length} characters`);
