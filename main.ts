import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one line roasting a programming language, capped at 160
// characters. 104 characters, inside the 1-160 gate. The line is a
// constant: no clock, no randomness, no environment value reaches the
// output, so every run is byte-identical.
// Revision pass (30 Nov): re-read against all five rubric criteria.
// Dropping "in that order" was tried and rejected - the three-beat
// escalation needs the ordering beat to pay off. The line stands.
const ENTRY =
  "Rust's borrow checker rejected my code, my design, and my will to live — in that order, at compile time.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
