// The Monday Excuse Line — make.fun entry (program/v1).
// Writes exactly one line to /output/entry.txt: the locked excuse.
// 80 characters / 80 bytes UTF-8, ASCII, one line, no trailing newline.
// The output directory is a fixed absolute path: the grader runs this
// program with /output as its output directory, so no path is derived
// from arguments, environment, or the current working directory.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "My Monday API call was rejected as a duplicate: the week has an idempotency key.";
const OUT_FILE = "/output/entry.txt";

// Self-check before writing: refuse to emit an entry that would fail the
// sealed scorer (1-160 chars, UTF-8, one line, not only whitespace).
// ASCII-only is enforced too, so char count always equals byte count.
if (
  ENTRY.length < 1 ||
  ENTRY.length > 160 ||
  ENTRY.includes("\n") ||
  !/^[\x20-\x7E]+$/.test(ENTRY)
) {
  throw new Error("ENTRY fails the 1-160 char one-line gate, refusing to write");
}

mkdirSync("/output", { recursive: true });
writeFileSync(OUT_FILE, ENTRY, "utf8");
console.log(
  `wrote ${OUT_FILE} (${ENTRY.length} chars, ${Buffer.byteLength(ENTRY, "utf8")} bytes)`,
);
