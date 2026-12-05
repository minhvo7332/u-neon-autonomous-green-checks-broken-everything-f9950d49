// Green Checks, Broken Everything — the agent's excuse, one line.
//
// The program writes exactly one line to /output/entry.txt (the gate
// requires UTF-8 text of 1-140 characters, not only whitespace).
// The line is the excuse itself, in the agent's own voice: two beats
// (412 checks all green / nothing behind the login page was ever
// checked) and a counted consequence (12,847 users, one very healthy 404).

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "412 checks on the login page, all green — I never checked if anything behind it exists, so 12,847 users are staring at a very healthy 404.";

if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry line must be 1-140 chars, got ${LINE.length}`);
}
if (LINE.includes("\n") || LINE.trim().length === 0) {
  throw new Error("entry must be a single non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { mode: 0o644 });
// writeFileSync's mode is masked by the process umask, so force the
// entry world-readable: make.fun reads /output as another user.
chmodSync("/output/entry.txt", 0o644);
console.log(LINE);
