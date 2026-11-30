import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Spec (program/v1, judged text): 1-140 characters, a single line, not whitespace-only.
const MIN_CHARS = 1;
const MAX_CHARS = 140;
// Any Unicode line break: LF, VT, FF, CR, NEL, LINE SEPARATOR, PARAGRAPH SEPARATOR.
const LINE_BREAK = /[\n\v\f\r\u0085\u2028\u2029]/;

// Setup: the plausible-sounding reason.
const SETUP = "I have to skip: my toddler hid my car keys in the toilet";
// Escalation: the situation turns into a standoff.
const ESCALATION = " and is now negotiating like it's a hostage exchange.";
// Kicker: the demands.
const KICKER = " He wants cookies. Plural.";

const ENTRY = SETUP + ESCALATION + KICKER;

function validate(text: string): void {
  // Count code points, not UTF-16 units, so astral characters count once.
  const length = [...text].length;
  if (length < MIN_CHARS || length > MAX_CHARS) {
    throw new Error(`entry must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${length}`);
  }
  if (LINE_BREAK.test(text)) {
    throw new Error("entry must be a single line");
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be whitespace-only");
  }
}

validate(ENTRY);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
// Exactly one trailing newline.
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
