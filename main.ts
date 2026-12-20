// The Funniest Text Your Dog Would Send You.
// Entry program: writes the one-line entry to entry.txt in
// the output directory and prints it, after checking it fits
// the brief (one line, at most 160 characters).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 160;
const OUTPUT_NAME = "entry.txt";

const LINE = "Human, the neighbor's cat sat in OUR driveway for six whole minutes and I barked the entire time, so I saved the house again. Treat?";

function checkLine(line) {
  if (!line.trim()) throw new Error("empty line");
  if (line.includes("\n")) throw new Error("one line only");
  if (line.length > MAX_CHARS) throw new Error(`line is ${line.length} chars, limit ${MAX_CHARS}`);
  return line;
}

function normaliseSpaces(text) {
  return text.split(/\s+/).filter(Boolean).join(" ");
}
function wordCount(text) {
  return normaliseSpaces(text).split(" ").length;
}
const line = checkLine(normaliseSpaces(LINE));
if (wordCount(line) < 8) throw new Error("line too thin to land");
const dir = process.env.MAKEFUN_OUTPUT_DIR?.trim() || "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, OUTPUT_NAME), line + "\n", "utf8");
console.log(line);
console.log(`(${line.length} characters, ${wordCount(line)} words)`);
