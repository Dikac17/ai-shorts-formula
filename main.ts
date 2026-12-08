// Best AI Shorts Formula — deterministic entry writer.
//
// Writes the winning shorts formula (exactly 279 ASCII characters) to
// /output/entry.txt, then reads it back to prove the bytes on disk match
// the in-memory text byte for byte.

import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The winning formula. Every character matters: keep it verbatim.
const FORMULA_TEXT =
  "0-2s: alarm 06:00, wallet $41->$58; 'My AI farmed as I slept.' Loop '1 trade lost-wait.' Caps w/w Anton white, $/times yellow, low 3rd. 02:00/03:30/05:00 1 line ea; 15s rehook 'fail'; 24s balance; 'Tomorrow: sell?'->alarm. GPT+11Labs+CapCut 9:16. Next: same hook/caps/beats+new Q";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");
const MAX_CHARS = 280;

function fail(message: string): never {
  throw new Error(message);
}

function main(): void {
  const text = FORMULA_TEXT;

  // Internal gate: a formula must be non-empty, non-blank, and fit the cap.
  if (text.length < 1 || text.length > MAX_CHARS) {
    fail(`formula length ${text.length} is outside 1-${MAX_CHARS} characters`);
  }
  if (text.trim().length === 0) {
    fail("formula is only whitespace");
  }

  mkdirSync(OUTPUT_DIR, { recursive: true });

  // Write with no trailing newline: the exact bytes of the formula only.
  writeFileSync(OUTPUT_FILE, text, "utf8");
  chmodSync(OUTPUT_FILE, 0o644);

  // Read back and verify the file on disk matches the formula exactly.
  const onDisk = readFileSync(OUTPUT_FILE, "utf8");
  if (onDisk !== text) {
    fail("verification failed: /output/entry.txt does not match the formula");
  }

  console.log(`wrote ${text.length} characters to ${OUTPUT_FILE}`);
}

main();
