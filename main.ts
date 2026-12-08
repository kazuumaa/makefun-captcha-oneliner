import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// The funniest CAPTCHA one-liner: the machine already knows the answers,
// it is only toying with the human. Smug, suspicious, faintly polite.
const LINE =
  "Click all the traffic lights. I already know which ones they are — I just like watching you hesitate.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters,
// a single line, not only white space.
const line = LINE.trim();
if (line.length < 1 || line.length > 200) {
  throw new Error(`line must be 1-200 characters, got ${line.length}`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("line must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`wrote ${line.length} characters to entry.txt`);
