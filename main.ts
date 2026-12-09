// Late Again — The One-Line Excuse-Off: the entry program.
// One line, one excuse, written to entry.txt for the program/v1 gate.
// No network, no randomness, no clock reads: the same run every time.
import { writeFileSync, readFileSync, mkdirSync } from "node:fs";
import { join as joinPath } from "node:path";

const EXCUSE: string =
  "i'm not late — in another universe, i'm already there, having coffee and wondering where everyone is";

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Gate 1 — the excuse must fit in one sentence of 1-140 characters.
const excuseLength: number = [...EXCUSE].length;
if (excuseLength < 1 || excuseLength > 140) {
  throw new Error(`excuse must be 1-140 chars, got ${excuseLength}`);
}

// Gate 2 — the excuse must be exactly one line.
if (/\n|\r/.test(EXCUSE)) {
  throw new Error("excuse must be one line, no newline allowed");
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(joinPath(outputDir, "entry.txt"), EXCUSE, "utf8");

// Gate 3 — read it back: the bytes on disk must match the excuse exactly.
const onDisk = readFileSync(joinPath(outputDir, "entry.txt"), "utf8");
if (onDisk !== EXCUSE) {
  throw new Error("entry.txt on disk does not match the excuse");
}
console.log(EXCUSE);
