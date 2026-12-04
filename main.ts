import { mkdirSync, writeFileSync } from "node:fs";

// One-sentence excuse for arriving late to a meeting.
// Concrete detail (door code, meeting notes, boss's name), escalating
// absurdity (a parrot that knows the code), twist at the very end.
const ENTRY =
  "Sorry I'm late \u2014 my neighbour's parrot learned my door code, let itself in, and shredded my meeting notes while screaming my boss's name.";

// Self-check the competition gate before writing: UTF-8 text, 1-199 chars,
// not whitespace-only, exactly one sentence (one terminal full stop).
const chars = [...ENTRY].length;
if (chars < 1 || chars > 199) {
  throw new Error(`entry is ${chars} chars, gate requires 1-199`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry is whitespace-only");
}
const sentenceEnders = (ENTRY.match(/[.!?]/g) ?? []).length;
if (sentenceEnders !== 1) {
  throw new Error(`entry has ${sentenceEnders} sentence enders, gate wants 1`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
