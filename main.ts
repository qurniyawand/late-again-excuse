// Late Again: The One-Line Excuse-Off
// Writes one line — the funniest excuse for arriving late — to entry.txt.
// Deterministic: no network, no randomness, no clock reads.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "i'm not late — in another universe, i'm already there, having coffee and wondering where everyone is";

// The gate accepts one sentence of 1-140 chars. Fail loudly here
// instead of writing an entry the grader would refuse.
const chars = [...EXCUSE].length;
if (chars < 1 || chars > 140) {
  throw new Error(`excuse must be 1-140 chars, got ${chars}`);
}
// The entry must be a single line — reject any newline outright.
if (EXCUSE.includes("\n") || EXCUSE.includes("\r")) {
  throw new Error("excuse must be a single line, no newline allowed");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EXCUSE, "utf8");
console.log(EXCUSE);
