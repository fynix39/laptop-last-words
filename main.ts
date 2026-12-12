import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE = "I lived, I loved, I overheated.";

const chars = [...LINE];
if (chars.length < 1 || chars.length > 120) {
  throw new Error(`entry must be 1-120 characters, got ${chars.length}`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

// Exact-shape assertions: this entry is a single 31-character ASCII line,
// so pin the character count, byte count, and single-line form before writing.
const EXPECTED_CHARS = 31;
const expectedBytes = Buffer.from(LINE, "utf8");
if (chars.length !== EXPECTED_CHARS) {
  throw new Error(`entry must be exactly ${EXPECTED_CHARS} characters, got ${chars.length}`);
}
if (expectedBytes.length !== EXPECTED_CHARS) {
  throw new Error(`entry must be exactly ${EXPECTED_CHARS} UTF-8 bytes, got ${expectedBytes.length}`);
}
if (/[\r\n]/.test(LINE)) {
  throw new Error("entry must be a single line with no newline characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", expectedBytes);

const readBackBytes = readFileSync("/output/entry.txt");
if (!readBackBytes.equals(expectedBytes)) {
  throw new Error(
    `byte-exact read-back verification failed: entry.txt is ${readBackBytes.length} bytes, expected ${expectedBytes.length} identical bytes`,
  );
}
console.log(`wrote ${chars.length} characters (${expectedBytes.length} bytes) to /output/entry.txt`);
