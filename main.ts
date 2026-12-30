import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Joke mechanism: the bus treats its timetable as a moral code — it runs
// on the 8:14, so a wave at 8:13:40 is twenty seconds of presumption it
// refuses to reward, and stopping early once would mean stopping for
// anything.
const ENTRY =
  "I run on the 8:14, not on your feelings—you waved at 8:13:40, and a bus that stops for 8:13:40 is a bus that'll stop for anything.";

function assertEntry(text: string): void {
  if (text.length < 1 || text.length > 280) {
    throw new Error(`Entry must be 1-280 characters, got ${text.length}`);
  }
  const endings = text.match(/[.!?]/g) ?? [];
  if (endings.length !== 1 || !/[.!?]$/.test(text)) {
    throw new Error("Entry must be a single sentence ending with one punctuation mark");
  }
}

assertEntry(ENTRY);

const here = dirname(fileURLToPath(import.meta.url));
const outPath = join(here, "output", "entry.txt");
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY + "\n", "utf8");

console.log(ENTRY);
console.log(`Characters: ${ENTRY.length}`);
console.log("Validation passed: 1-280 chars, single sentence");
console.log(`Wrote: ${outPath}`);
