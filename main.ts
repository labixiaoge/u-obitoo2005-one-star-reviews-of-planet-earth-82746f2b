// One-Star Review of Planet Earth — make.fun bounty entry.
//
// Writes a single deadpan one-star review (1–159 characters, one line)
// to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// Deterministic: no network, no randomness, no clock, no environment secrets.
//
// The review, written for this entry: the planet is mostly water, and yet
// the water comes back to us sold by the bottle. "Sell it back to me" is
// the turn — it was ours to begin with — and "One star:" frames the line
// as a review of the planet itself, not a stray joke.
// Revised 2026-12-02: tightened this header comment for clarity; the
// review text, validation, and output below are unchanged.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const REVIEW =
  "One star: the planet is 70% water and they still sell it back to me by the bottle.";

function main(): void {
  const review = REVIEW.trim();
  if (review.length < 1 || review.length > 159) {
    throw new Error(`review must be 1-159 characters, got ${review.length}`);
  }
  if (review.includes("\n") || review.includes("\r")) {
    throw new Error("review must be a single line");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), review + "\n", "utf8");
  console.log(`wrote ${review.length}-character review to ${join(outDir, "entry.txt")}`);
}

main();
