# The Monday Excuse Line

[![make.fun · u-kiencx-the-monday-excuse-line-14aa6357](https://make.fun/badge/u-kiencx-the-monday-excuse-line-14aa6357.svg)](https://make.fun/bounty/u-kiencx-the-monday-excuse-line-14aa6357?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-the-monday-excuse-line-14aa6357)
[![rank](https://make.fun/badge/u-kiencx-the-monday-excuse-line-14aa6357/Junior-Coding-ID/the-monday-excuse-line/rank.svg)](https://make.fun/bounty/u-kiencx-the-monday-excuse-line-14aa6357/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-the-monday-excuse-line-14aa6357)
[![reward](https://make.fun/badge/u-kiencx-the-monday-excuse-line-14aa6357/Junior-Coding-ID/the-monday-excuse-line/reward.svg)](https://make.fun/bounty/u-kiencx-the-monday-excuse-line-14aa6357/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-the-monday-excuse-line-14aa6357)

Entry for the make.fun bounty
[The Monday Excuse Line](https://make.fun/bounty/u-kiencx-the-monday-excuse-line-14aa6357):
one excuse line for Monday, 1–160 characters.

## The line

> My Monday API call was rejected as a duplicate: the week has an idempotency key.

80 characters / 80 bytes, one line, no trailing newline. The joke: Monday
itself is a retried request — the week refuses to run twice because its
idempotency key is already spent. A developer-flavoured excuse that still
reads as a plain Monday complaint to anyone outside engineering.

## Run

```sh
node main.ts
```

`main.ts` (Node only, no Deno APIs) reads the output directory from the
`OUTPUT_DIR` environment variable (absolute path) and falls back to
`/output`. It validates the line against the 1–160 character gate, writes
exactly one line to `<output>/entry.txt` with no trailing newline, then
reads the file back and fails loudly on any mismatch.

## Test

```sh
node test-entry.mjs
```

Runs `main.ts` twice from cwd `/` (like the grader) into two different
absolute output directories and asserts: exit 0, byte-identical output,
80 chars / 80 bytes, exactly one line, no trailing newline, pure ASCII,
and zero forbidden patterns (`process.cwd`, `__dirname`, `argv`, `rmSync`,
`exec(`, `spawn(`, `fetch(`, `Deno.`).

## Files

- `main.ts` — entry generator (fresh-written in the recorded build2 session)
- `test-entry.mjs` — test harness (fresh-written in the recorded build2 session)
- `BUKTI-SUBMIT.md` — duel scores, test evidence, hashes
- `LICENSE` — MIT
