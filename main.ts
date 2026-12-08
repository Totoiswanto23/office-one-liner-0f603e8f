// The Office One-Liner Open — make.fun entry.
//
// The joke's angle: the "open-door policy". The boss sells it as
// approachability and trust, but the punchline flips it — the door is
// only open so he can watch who is still chained to their desk at
// 6 p.m. Same policy, opposite meaning: openness as surveillance.
// It sounds like something a real coworker would mutter on the way
// out, and it turns on a meeting-room cliché without quoting one.

import { mkdirSync, writeFileSync } from "node:fs";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// One office joke: the open-door policy, re-read as a surveillance tool.
const JOKE =
  "Our boss calls it an open-door policy, but the door is only open so he can see who's still at their desk at 6 p.m.";

// Gate: 1–280 characters, a single line, not only whitespace,
// and no leading/trailing whitespace.
const MIN_CHARS = 1;
const MAX_CHARS = 280;
if (JOKE.includes("\n")) {
  throw new Error("Joke must be a single line");
}
if (JOKE.length < MIN_CHARS || JOKE.length > MAX_CHARS) {
  throw new Error(
    `Joke must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${JOKE.length}`,
  );
}
if (JOKE.trim().length === 0) {
  throw new Error("Joke must not be only whitespace");
}
if (JOKE !== JOKE.trim()) {
  throw new Error("Joke must not have leading or trailing whitespace");
}

mkdirSync(OUTPUT_DIR, { recursive: true });
// No trailing newline: the gate reads the file exactly as written.
writeFileSync(`${OUTPUT_DIR}/entry.txt`, JOKE, "utf8");

console.log(`Wrote ${JOKE.length} characters to ${OUTPUT_DIR}/entry.txt`);
console.log(JOKE);
