import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const line =
  "★☆☆☆☆ Ambiance: back pocket, sat on all day. Menu: receipts, expired coupons, an \"emergency\" $20 spent every Friday — then he shakes me at checkout like I hid it. Would not return; I can't leave.";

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
if (!line.includes("Ambiance:") || !line.includes("Would not return")) {
  throw new Error("line must keep its Yelp-review framing");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
await mkdir(outputDir, { recursive: true });
await writeFile(join(outputDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
console.log(`${line.length} characters`);
