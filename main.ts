// The Nightshift Tagline Contest — make.fun entry.
// Writes one tagline to <MAKEFUN_OUTPUT_DIR>/entry.txt.
//
// The tagline (v2): Nightshift keeps the x402 agent-payment ledger
// honest — live totals, openly fixed when wrong. The honesty hook
// leads this time; v1's counting-first wording was judged a duplicate.

import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

const TAGLINE =
  "Nightshift keeps the x402 agent-payment ledger honest: live totals, openly fixed when wrong.";

function wordCount(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function charCount(text: string): number {
  return [...text].length;
}

// Gate from the kit RULES: UTF-8 text, 1-100 characters, under 15 words,
// on a single line.
const MAX_CHARS = 100;
const MAX_WORDS = 15;

function checkGate(text: string): void {
  const chars = charCount(text);
  const words = wordCount(text);
  if (text.includes("\n")) {
    throw new Error("tagline must be a single line");
  }
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`tagline must be 1-${MAX_CHARS} characters, got ${chars}`);
  }
  if (words >= MAX_WORDS) {
    throw new Error(`tagline must be under ${MAX_WORDS} words, got ${words}`);
  }
}

function main(): void {
  checkGate(TAGLINE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const file = join(outDir, "entry.txt");
  writeFileSync(file, TAGLINE, "utf8");
  const back = readFileSync(file, "utf8");
  if (back !== TAGLINE) {
    throw new Error("entry.txt does not match the tagline after writing");
  }
  console.log(`wrote ${file}: ${charCount(back)} chars, ${wordCount(back)} words`);
}

main();
