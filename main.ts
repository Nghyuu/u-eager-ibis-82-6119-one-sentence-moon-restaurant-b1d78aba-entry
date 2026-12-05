import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

// One-sentence Moon restaurant review: the joke is the reservation.
// Booked in 1969, seated fifty-seven years later in a crater, one
// grey plate of dust, billed for the view — verdict at the end.
const sentence =
  "I booked this table in 1969, and fifty-seven years later the Moon seated me in a crater, served one grey plate of dust, and charged me for the view \u2014 go once for the story, never for the food.";

function fail(message: string): never {
  throw new Error(message);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outputDir) {
  fail("MAKEFUN_OUTPUT_DIR is not set");
}

const text = sentence.trim();
if (text.length < 1 || text.length > 240) {
  fail(`entry must be 1-240 characters, got ${text.length}`);
}
const fullStops = text.split("").filter((ch) => ch === ".").length;
if (fullStops !== 1 || !text.endsWith(".")) {
  fail("entry must be exactly one sentence with a single trailing period");
}

mkdirSync(outputDir, { recursive: true });
const entryPath = join(outputDir, "entry.txt");
writeFileSync(entryPath, text, "utf8");
try {
  chmodSync(entryPath, 0o644);
} catch {
  // chmod is best effort; the entry is already written
}
