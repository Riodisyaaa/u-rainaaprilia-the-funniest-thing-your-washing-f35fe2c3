import { mkdirSync, writeFileSync } from "node:fs";

// One short first-person line in the washing machine's voice:
// smug, theatrical, and quietly threatening about what the drum knows.
const ENTRY =
  "I spin your secrets at 1,400 RPM every load and keep all of them. The lint trap knows things about you your diary never will.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 280 characters,
// not only white space. Refuse to write anything that would fail it.
if (ENTRY.length < 1 || ENTRY.length > 280 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} is outside the 1-280 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
