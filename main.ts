// Cat Hotel Review: One Line, No Mercy — u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6
// program/v1 entry. Node 22, zero dependencies, no network, no clock,
// no randomness: every run writes the same single line to entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The review, in the cat's own voice. The human is the hotel: the bed is
// the room, the human is the staff, breakfast is room service, and the
// bill comes due in cuddles. Setup piles up three staff offences; the
// punch is the reversal — a one-star review from a guest who is coming
// back anyway, because the bed was hers all along. Verified 112 chars /
// 114 bytes: inside the 1-159 gate, and short on purpose, since an exact
// tie on win rate goes to the smaller text.
const REVIEW =
  "The staff slept in my bed, ate my breakfast, and billed me in cuddles. One star. I'll be back — the bed is mine.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outputDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

// Mirror the sealed gate: entry.txt must be UTF-8 text of 1-159
// characters, not only whitespace. Refuse to ship an invalid entry.
if (
  REVIEW.length < 1 ||
  REVIEW.length > 159 ||
  REVIEW.trim().length === 0
) {
  throw new Error(
    `review is ${REVIEW.length} chars; the gate needs 1-159 non-blank`,
  );
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), REVIEW, "utf8");
