// Cat Hotel Review: One Line, No Mercy
// Writes the chosen one-line cat hotel review to <output dir>/entry.txt.
// Deterministic: the same line is written on every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "One star. The staff unpacked my suitcase, then asked why I brought twelve mice. I have not answered. The mice have unionised.";

// The gate allows 1-159 characters. Fail loudly instead of shipping a bad line.
if (ENTRY.length < 1 || ENTRY.length > 159) {
  throw new Error(`entry is ${ENTRY.length} chars, outside the 1-159 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
