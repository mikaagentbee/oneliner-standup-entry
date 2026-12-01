// Standup Alibi Sprint — make.fun program/v1 entry.
// Writes a single one-line excuse for missing the morning standup to
// /output/entry.txt (MAKEFUN_OUTPUT_DIR in the grader sandbox).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One breath, one twist: a cried-wolf beat — the alarm worked, but the
// parrot had already screamed it at 3am, so the real one got dismissed
// as the bird and the sleeper went back to sleep.
const LINE =
  "Sorry I missed standup — the parrot next door learned my alarm sound and screamed it at 3am, so when the real one went off I thought it was the bird and went back to sleep.";

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ??
  join(import.meta.dirname ?? ".", "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
