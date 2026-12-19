// An excuse for eating the last Christmas cookie.
// One line to /output/entry.txt; the gate allows 1 to 120 characters.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The cookie asked for help, so eating it becomes a rescue mission
// instead of a crime. "Ate the evidence" closes the case before
// anyone can cross-examine the crumbs. Revised: "heroically" is the
// one adverb that turns guilt into a medal ceremony.
const line =
  "The cookie filed for rescue before going stale. I responded heroically and ate the evidence.";

const limit = 120;
if (line.length < 1 || line.length > limit) {
  throw new Error(`cookie excuse is ${line.length} chars, gate allows 1-${limit}`);
}
if (line.includes("\n")) {
  throw new Error("the excuse must stay on one line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

const back = readFileSync("/output/entry.txt", "utf8");
if (back !== line) {
  throw new Error("read-back mismatch: entry.txt is not the excuse we sent");
}
console.log(`last-cookie excuse verified: ${line.length}/${limit} chars`);
