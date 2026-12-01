// The Monday Excuse Line — entry generator (fresh build, session build2).
// Bounty: https://make.fun/bounty/u-kiencx-the-monday-excuse-line-14aa6357
// Writes exactly one line (the final locked excuse) to <output>/entry.txt,
// with no trailing newline. Output dir comes from OUTPUT_DIR (absolute)
// or falls back to /output. Node only — no Deno APIs.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// Absolute anchor for this script itself — never relies on cwd.
const SCRIPT_DIR = dirname(fileURLToPath(import.meta.url));

const FINAL_LINE =
  "My Monday API call was rejected as a duplicate: the week has an idempotency key.";

function resolveOutputDir(): string {
  const fromEnv = process.env.OUTPUT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) {
    return resolve(fromEnv);
  }
  return "/output";
}

function validateLine(line: string): void {
  // Gate 1-160 karakter (brief): entry harus 1 baris, 1-160 karakter, ASCII.
  if (line.length < 1 || line.length > 160) {
    throw new Error(`entry length ${line.length} outside gate 1-160`);
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("entry must be exactly one line");
  }
  if (/[^\x00-\x7F]/.test(line)) {
    throw new Error("entry must be pure ASCII");
  }
}

function main(): void {
  validateLine(FINAL_LINE);
  const outDir = resolveOutputDir();
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, FINAL_LINE, "utf8");
  // Read-back verification: the file on disk must be byte-identical to
  // FINAL_LINE — fail loudly instead of silently shipping a wrong entry.
  const written = readFileSync(target, "utf8");
  if (written !== FINAL_LINE) {
    throw new Error(
      `read-back mismatch: entry.txt differs from FINAL_LINE (script dir ${SCRIPT_DIR})`
    );
  }
}

main();
