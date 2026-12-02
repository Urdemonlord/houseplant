// The Houseplant's Complaint, One Line
// Writes the plant's single text message to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Gate: 1-140 UTF-8 characters, one line, at most 20 words. Fails loudly otherwise.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "It's been a week. My soil cracked, my leaves curled, and I watched you water the plastic plant instead.";

const words = ENTRY.trim().split(/\s+/).length;
const chars = [...ENTRY].length;
if (ENTRY !== ENTRY.trim() || /\s{2,}/.test(ENTRY)) {
  throw new Error("entry must not have leading/trailing or consecutive whitespace");
}
if (chars < 1 || chars > 140) {
  throw new Error(`entry is ${chars} characters, gate needs 1-140`);
}
if (words > 20) {
  throw new Error(`entry is ${words} words, limit is 20`);
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
