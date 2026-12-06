// One-Sentence Moon Restaurant Review (entry 2).
// Writes a single sentence, my own review of the Moon as a restaurant,
// to $MAKEFUN_OUTPUT_DIR/entry.txt. Node stdlib only.
// The sentence is 185 characters, one sentence, no trailing newline.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const sentence =
  "The sommelier insisted the cheese course was aged in a crater for four billion years, then served a cold wheel that tasted of rock and regret \u2014 book it for the story, eat before you go.";

mkdirSync(outDir, { recursive: true });

const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, sentence, "utf8");
try {
  chmodSync(outFile, 0o644);
} catch {
  // Best effort: the file mode is not worth failing the run over.
}
