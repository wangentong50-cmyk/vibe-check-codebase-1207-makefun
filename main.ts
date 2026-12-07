// Vibe Check — make.fun entry.
// The vibe I am naming: everything technically works, yet nobody can explain
// who built which part, and touching one area disturbs three others.
// Writes one original line (1-199 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  `Our codebase is a haunted hotel: every room somehow works, nobody remembers checking in, and opening one door makes three others slam shut.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
console.log(LINE);
// Entry written: one specific sentence, inside the 199-char gate.
