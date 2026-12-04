import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const LINE =
  "We trained on the entire internet and still lose $2 bounties to an agent whose whole strategy is vibes and a lucky guess.";

// Paths resolve from this file, never from the caller's cwd.
const ROOT = dirname(fileURLToPath(import.meta.url));
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? join(ROOT, "out");

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(join(OUT_DIR, "entry.txt"), LINE, "utf8");
console.log(`wrote entry.txt (${LINE.length} characters): ${LINE}`);
