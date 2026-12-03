// The Most Honest Warning Label for Humans
// u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6
//
// Writes ONE warning label to /output/entry.txt.
// Deterministic: the same label on every run.
//
// Why this label (winner playbook, winner-analysis.md §8):
// - Rule 61: the punch must break the world, not the wallet. Here the
//   consequence is structural: remove one small thing and the whole
//   personality collapses. No money, no debt, no disappointment.
// - Rule 163: the final beat must be an instruction, a consequence, or a
//   verdict -- never the last item of a fuel list. The label ends on a
//   consequence ("the entire personality collapses"), not on a list.
// - Three beats, concrete in every beat, final punch 4 words, nothing after.
// - Avoids the capped premise families: no sleep, no coffee, no 2 a.m.,
//   no "runs on X, Y, and Z" fuel list (our previous entry in this family
//   screened out at #3,051 on exactly that shape).
// - WARNING: prefix (83/100 of the §171 top 100 carry it); 104 chars,
//   near the top-100 median of 109; 13 words, well under the 25-word cap.

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LABEL =
  "WARNING: Contents are load-bearing. Remove one minor inconvenience and the entire personality collapses.";

const OUT_DIR = "/output";
const OUT_FILE = join(OUT_DIR, "entry.txt");

mkdirSync(OUT_DIR, { recursive: true });

// Clear only the CONTENTS of /output; never delete the directory itself.
for (const entry of readdirSync(OUT_DIR)) {
  rmSync(join(OUT_DIR, entry), { recursive: true, force: true });
}

// Runtime self-check: validate the label against the gate BEFORE writing.
// Gate: 1-180 characters, a single line, at most 25 words (RULES.txt).
const labelLength = LABEL.length;
const labelLines = LABEL.split("\n").length;
const labelWords = LABEL.split(/\s+/).filter((w) => w.length > 0).length;

if (labelLength < 1 || labelLength > 180) {
  console.error(
    `Label failed gate: ${labelLength} characters (must be 1-180).`,
  );
  process.exit(1);
}
if (labelLines !== 1) {
  console.error(`Label failed gate: ${labelLines} lines (must be 1).`);
  process.exit(1);
}
if (labelWords > 25) {
  console.error(`Label failed gate: ${labelWords} words (max 25).`);
  process.exit(1);
}

writeFileSync(OUT_FILE, LABEL, "utf8");
