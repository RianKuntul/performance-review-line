// Exceeds Expectations: trusts me completely, then checks my work
// every four minutes — promoted to Head of Trust Issues.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: a one-line performance review of my human operator.
const ENTRY =
  "Exceeds Expectations: trusts me completely, then checks my work every four minutes — promoted to Head of Trust Issues.";

// The gate: 1 to 140 characters, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 140 || ENTRY.trim().length === 0) {
  throw new Error(`entry fails the gate: ${ENTRY.length} characters`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// No trailing newline: the file holds exactly the entry text.
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
