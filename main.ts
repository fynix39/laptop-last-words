import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE = "I lived, I loved, I overheated.";

const chars = [...LINE];
if (chars.length < 1 || chars.length > 120) {
  throw new Error(`entry must be 1-120 characters, got ${chars.length}`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

const readBack = readFileSync("/output/entry.txt", "utf8");
if (readBack !== LINE) {
  throw new Error("read-back verification failed: entry.txt does not match the line");
}
console.log(`wrote ${chars.length} characters to /output/entry.txt`);
