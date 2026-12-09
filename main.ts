// One-line excuse for make.fun's "Best Excuse Wins" bounty.
// Writes exactly one sentence to entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "My laptop died, my backup died, and the Wi-Fi died out of sympathy, so the deadline died too.";

// Guard the bounty constraints at runtime: one sentence, at most 140 characters.
const sentences = SENTENCE.split(/[.!?]+/).filter((s) => s.trim().length > 0);
if (SENTENCE.length > 140) {
  throw new Error(`entry is ${SENTENCE.length} characters, over the 140-character limit`);
}
if (sentences.length !== 1) {
  throw new Error(`entry must be exactly one sentence, found ${sentences.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), SENTENCE, "utf8");
