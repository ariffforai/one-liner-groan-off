// One-Liner Groan-Off entry.
// Writes one original dad joke, a single line, to /output/entry.txt.
// Node stdlib only, deterministic, no randomness, no network.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The entry line. A baker setup with a double pun: "half-baked" primes the
// bakery, and the punchline lands in the last words:
// "the yeast I can do" = "the least I can do".
const LINE =
  "I told the baker his puns were half-baked. He said, 'That's the yeast I can do.'";

// Gate: the house scorer requires UTF-8 text of 1 to 140 characters,
// not only whitespace, and a single line. The tie-break also rewards the
// smaller text (fewer bytes), so the line is kept pure ASCII: with ASCII,
// bytes == characters, and every byte is one the judge sees plainly.
const chars = [...LINE].length;
const bytes = Buffer.byteLength(LINE, "utf8");
if (chars < 1 || chars > 140) {
  throw new Error(`entry out of range: ${chars} characters (must be 1-140)`);
}
if (bytes > 140) {
  throw new Error(`entry out of range: ${bytes} bytes (must be 1-140)`);
}
if (!/^[\x00-\x7F]*$/.test(LINE)) {
  throw new Error("entry must be pure ASCII so bytes == characters");
}
if (LINE.trim().length === 0) {
  throw new Error("entry is only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Verify the written file round-trips exactly: same bytes, no newline added.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== LINE) {
  throw new Error("written entry.txt does not match the entry line exactly");
}
console.log(
  `wrote ${chars} chars, ${bytes} bytes to /output/entry.txt`,
);
