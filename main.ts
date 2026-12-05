// Indonesia in One Line
// make.fun entry program — writes a single line to /output/entry.txt.
//
// Indonesia in one line: sunrise over Bali's beaches, volcanoes,
// rendang, gamelan, and the warmest smiles on earth — come hungry,
// leave planning your return.
import { mkdirSync, writeFileSync } from "node:fs";

// --- Entry content -------------------------------------------------------

// The one-line portrait of Indonesia, kept in a named constant so the
// wording stays verbatim while the program around it can change.
const ONE_LINE =
  "Indonesia: sunrise over Bali's beaches, volcanoes, rendang, gamelan, and the warmest smiles on earth — come hungry, leave planning your return.";

// Gate limit for this bounty: the entry must be a single line of 1-280 chars.
const MAX_CHARS = 280;
const OUTPUT_PATH = "/output/entry.txt";

// --- Validation ----------------------------------------------------------

function validateEntry(text: string, maxChars: number): void {
  if (text.length < 1 || text.length > maxChars) {
    throw new Error(`entry is ${text.length} chars, must be 1-${maxChars}`);
  }
  if (!text.trim()) {
    throw new Error("entry must not be only whitespace");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

// --- Output --------------------------------------------------------------

function writeEntry(text: string): void {
  validateEntry(text, MAX_CHARS);
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUTPUT_PATH, text, "utf8");
}

writeEntry(ONE_LINE);
console.log(ONE_LINE);
console.log(`(${ONE_LINE.length} chars, limit ${MAX_CHARS})`);
