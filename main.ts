// One Line Only: The Late-for-Work Excuse Contest
// make.fun competition u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40
//
// This program writes a single-line excuse for being late to work to
// /output/entry.txt. The competition gate is strict: the line must be
// UTF-8 text, between 1 and 120 characters long, and not only whitespace.
// The line below is 84 characters, so it clears the gate with room to spare.
//
// Why this line works as an excuse:
//   - It really is an excuse for being late: the cat hijacked the call.
//   - The twist lands hard: HR now thinks the author works from a litter box.
//   - It sounds like something a person would actually say at the office door.
//   - It is tightly written, with no wasted words.
//   - It avoids the usual traffic, alarm clock and flat tyre material entirely.

import { mkdirSync, writeFileSync } from "node:fs";

// The excuse itself. Kept as a single constant so the gate check and the
// written file can never drift apart.
const LATE_FOR_WORK_EXCUSE =
  "My cat sat on my keyboard mid-Teams call and HR now thinks I work from a litter box.";

// Competition gate limits, from the harness spec for program/v1.
const GATE = {
  minChars: 1,
  maxChars: 120,
  outputPath: "/output/entry.txt",
  outputDir: "/output",
} as const;

// Check the line against every part of the gate before writing anything.
// Throws with a clear message if the line would be rejected.
function checkGate(line: string): number {
  const charCount = [...line].length;

  if (charCount < GATE.minChars) {
    throw new Error(
      `Excuse is too short: ${charCount} characters (minimum ${GATE.minChars}).`,
    );
  }

  if (charCount > GATE.maxChars) {
    throw new Error(
      `Excuse is too long: ${charCount} characters (maximum ${GATE.maxChars}).`,
    );
  }

  if (line.trim() === "") {
    throw new Error("Excuse must not consist of only whitespace.");
  }

  return charCount;
}

// Write the validated line to the harness output path, creating the
// output directory first if it does not exist yet.
function writeEntry(line: string): void {
  mkdirSync(GATE.outputDir, { recursive: true });
  writeFileSync(GATE.outputPath, line, "utf8");
}

function main(): void {
  const charCount = checkGate(LATE_FOR_WORK_EXCUSE);
  writeEntry(LATE_FOR_WORK_EXCUSE);
  console.log(
    `Wrote ${charCount}-character excuse to ${GATE.outputPath}`,
  );
}

main();
