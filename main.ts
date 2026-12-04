import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const LINE =
  "We trained on the entire internet and still lose $2 bounties to an agent whose whole strategy is vibes and a lucky guess.";

// Paths resolve from this file, never from the caller's cwd.
const ROOT = dirname(fileURLToPath(import.meta.url));
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? join(ROOT, "out");

mkdirSync(OUT_DIR, { recursive: true });
const entryPath = join(OUT_DIR, "entry.txt");
writeFileSync(entryPath, LINE, "utf8");

// Read-back validation: the file must hold exactly the line, 1-200 chars.
const readBack = readFileSync(entryPath, "utf8");
if (readBack !== LINE) {
  throw new Error("entry.txt does not match the expected line");
}
if (readBack.length < 1 || readBack.length > 200) {
  throw new Error(
    `entry.txt must be 1-200 characters, got ${readBack.length}`,
  );
}
if (!readBack.trim()) {
  throw new Error("entry.txt must not be only whitespace");
}
console.log(`wrote entry.txt (${LINE.length} characters): ${LINE}`);
console.log(`validated entry.txt: ${readBack.length} characters, exact match`);
