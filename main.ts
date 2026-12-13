import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const line =
  "★☆☆☆☆ Came for responsible budgeting, got 2am impulse buys, a gym app unopened since March, and round-ups skimming my change like a tip I never approved. Zero stars if Yelp allowed it.";

if (line.includes("\r") || line.includes("\n")) {
  throw new Error("line must be a single line");
}
if (line !== line.trim()) {
  throw new Error("line must be trimmed");
}
if (line.length < 1 || line.length > 199) {
  throw new Error(`line must be 1..199 characters, got ${line.length}`);
}
if (!line.startsWith("★☆☆☆☆ ") || line.includes("  ")) {
  throw new Error("line must open with a one-star rating and use single spaces");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
await mkdir(outputDir, { recursive: true });
await writeFile(join(outputDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
console.log(`${line.length} characters`);
