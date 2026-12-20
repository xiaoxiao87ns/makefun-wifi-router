import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";

// One Line: Your Wi-Fi Router Finally Confesses
// The first thing a Wi-Fi router says confessing why it dies at the
// worst moment every night. See docs/candidates.md for scoring.
const entry =
  "I wait for the final scene to die because you unplug me nightly, then call me 'the fast one.'";

function validate(line: string): void {
  if (line.length < 1 || line.length > 280) {
    throw new Error(`entry must be 1-280 characters, got ${line.length}`);
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("entry must be a single line");
  }
  if (line !== line.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  const words = line.split(/\s+/).filter(Boolean).length;
  if (words > 20) {
    throw new Error(`entry must be at most 20 words, got ${words}`);
  }
}

validate(entry);

const outputDir =
  process.env.MAKEFUN_OUTPUT_DIR || path.join(process.cwd(), "output");
mkdirSync(outputDir, { recursive: true });
const outputPath = path.join(outputDir, "entry.txt");
writeFileSync(outputPath, entry, "utf8");

console.log(entry);
console.log(`Wrote ${outputPath} (${entry.length} characters)`);
