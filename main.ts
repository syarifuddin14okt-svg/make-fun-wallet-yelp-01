// Your Wallet's One-Line Yelp Review of Your Spending
// A tired wallet rates its owner, Yelp-style, in a single line.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "★★☆☆☆ Arrived fat on payday, left holding lint, loyalty cards, and one sad coin; owner orders tap-to-pay like a tasting menu, then asks why I'm empty. Would not be sat on again.";

function validate(value: string): void {
  if (value !== value.trim()) {
    throw new Error("Line must not have leading or trailing whitespace.");
  }
  if (/[\r\n]/.test(value)) {
    throw new Error("Line must be a single line.");
  }
  if (value.length < 1 || value.length > 199) {
    throw new Error(`Line must be 1..199 chars, got ${value.length}.`);
  }
  if (!/^[★☆]{5} /.test(value)) {
    throw new Error("Line must open with a 5-star rating like ★★☆☆☆.");
  }
  if (/ {2,}|\t/.test(value)) {
    throw new Error("Line must use single spaces only, no tabs.");
  }
  const stars = value.slice(0, 5);
  if (!stars.includes("★") || !stars.includes("☆")) {
    throw new Error("A tired wallet's rating needs both filled and empty stars.");
  }
  if (value.slice(6).trim().length === 0) {
    throw new Error("The review text after the rating must not be empty.");
  }
}

validate(line);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");

console.log(line);
console.log(`(${line.length} chars)`);
