// The Worst Sentence in a Code Review
// make.fun bounty: u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f
// Writes exactly one line (59 characters) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
const LINE =
  "I see you fixed the bug by deleting the test that found it.";
// The bounty allows at most 280 UTF-8 characters, not only whitespace
// (gate confirmed from the kit RULES.txt).
if (LINE.length < 1 || LINE.length > 280 || LINE.trim().length === 0) {
  throw new Error(`Entry line is ${LINE.length} characters; must be 1-280.`);
}
// Verified locally: writes exactly 59 characters, one line, no trailing newline.
// Built 2026-12-07 in the fresh -v2 repo (competition opened 2026-12-06 23:05 WIB).
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
// The laugh comes entirely from recognition — every reviewer has seen this sin.
