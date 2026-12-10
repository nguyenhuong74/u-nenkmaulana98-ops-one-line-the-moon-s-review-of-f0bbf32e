import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Moon's review of Earth, after four billion years of watching.
const LINE =
  "Four billion years pulling tides, watching your lights blink on — and the species that looked back now stares at a phone instead of me.";

// The gate: /output/entry.txt must be 1–140 characters, one line, not blank.
if (LINE.length === 0 || LINE.length > 140 || LINE.includes("\n")) {
  throw new Error(`entry line must be 1-140 characters on one line, got ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// No trailing newline: the file is exactly the line, byte for byte, every run.
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
