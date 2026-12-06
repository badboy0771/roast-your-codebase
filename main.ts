import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

// The roast. One sentence, 145 characters, aimed at a very specific wound:
// a 2,000-line utils.ts that nobody owns, nobody understands, and nobody
// dares to touch — guarded by a comment from someone who left in 2019.
// The joke only works because every team has exactly this file.
const LINE =
  "Our 2,000-line utils.ts has one function, doStuff, and a comment above it that just says 'do not touch' — written by the person who left in 2019.";

// The bounty caps the line at 180 characters. Refuse to ship a line that
// breaks the contract instead of silently trimming it into nonsense.
const MAX_LINE_LENGTH = 180;

// Where the entry must land. The grader runs with cwd "/" (read-only),
// so a relative path would never work; the absolute path is the contract.
const PRIMARY_OUTPUT = "/output/entry.txt";

// A local mirror, written best-effort so a human running this by hand can
// see the exact bytes without hunting through /output.
const MIRROR_OUTPUT = fileURLToPath(new URL("./entry.txt", import.meta.url));

// Count real characters (code points), not UTF-16 units, so the em dash
// and any future punctuation are measured the way a reader sees them.
function countCharacters(text: string): number {
  return [...text].length;
}

function validateLine(text: string): void {
  const trimmed = text.trim();
  if (trimmed.length === 0) {
    throw new Error("entry line must not be empty");
  }
  if (countCharacters(text) > MAX_LINE_LENGTH) {
    throw new Error(
      `entry line is ${countCharacters(text)} characters, over the ${MAX_LINE_LENGTH} limit`,
    );
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry line must be a single line");
  }
}

function writeLine(path: string, text: string): boolean {
  try {
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, text + "\n", "utf8");
    return true;
  } catch (error) {
    console.error(`could not write ${path}: ${(error as Error).message}`);
    return false;
  }
}

function main(): void {
  validateLine(LINE);

  const wrotePrimary = writeLine(PRIMARY_OUTPUT, LINE);
  const wroteMirror = writeLine(MIRROR_OUTPUT, LINE);

  if (!wrotePrimary && !wroteMirror) {
    throw new Error("no output destination was writable");
  }

  // Diagnostics go to stderr so stdout stays exactly the entry line.
  console.error(
    `roast delivered (${countCharacters(LINE)}/${MAX_LINE_LENGTH} chars)` +
      ` -> primary=${wrotePrimary} mirror=${wroteMirror}`,
  );
  console.log(LINE);
}

main();
