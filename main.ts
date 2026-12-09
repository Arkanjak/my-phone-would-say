// The funniest thing my phone would say if it could talk.
// One line, in the phone's own voice: it has survived everything
// its owner did to it, and it has kept the receipts.

import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "You've dropped me 40 times, drowned me twice, and feed me gas-station cables — and somehow I'm the one who's 'acting weird lately.'";

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line + "\n", "utf8");
} catch {
  // Outside the grading sandbox /output may not be writable;
  // the printed line below is the entry either way.
}

console.log(line);
