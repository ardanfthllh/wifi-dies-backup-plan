// Wi-Fi Dies, One Sentence: The Funny Backup Plan
// Entry program for the make.fun bounty
// u-quiet-pika-28-9142-wi-fi-dies-one-sentence-the-ae9686d8.
//
// The whole job is deliberately tiny: put one funny sentence about the
// backup plan for a total Wi-Fi outage into entry.txt, inside whatever
// output folder the grader hands us. No network, no dependencies, just
// the Node standard library.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry itself. One sentence, one specific plan, one small twist:
// if the stream cannot buffer, the viewer can.
const ENTRY =
  "When the Wi-Fi dies, I tape a hand-drawn loading spinner to the TV and blink slowly at it until my brain believes Netflix is still buffering.";

// The gate allows 1 to 240 UTF-8 characters. We aim well under that so
// the line stays punchy, but the check below enforces the real limits.
const MIN_CHARS = 1;
const MAX_CHARS = 240;

function fail(message: string): never {
  console.error(`wifi-dies-backup-plan: ${message}`);
  process.exit(1);
}

function resolveOutputDir(): string {
  // Prefer the make.fun-specific variable, then the generic one, and
  // finally fall back to the sandbox default of /output.
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR;
  if (fromEnv !== undefined && fromEnv.trim() !== "") {
    return fromEnv;
  }
  return "/output";
}

function validateEntry(text: string): void {
  if (text.trim() === "" || text !== text.trim()) {
    fail("entry text is empty or padded");
  }
  if (text.includes("\n") || text.includes("\r")) {
    fail("entry text must be a single line");
  }
  // Tabs and other control characters would survive the trim check
  // above yet still corrupt the one-line entry, so reject them too.
  if (/[\u0000-\u001f\u007f]/.test(text)) {
    fail("entry text contains a tab or control character");
  }
  // The bounty asks for exactly one sentence: a single terminal
  // punctuation mark, sitting at the very end of the line.
  const terminals = [...text].filter((ch) => ".!?".includes(ch)).length;
  if (terminals !== 1 || !".!?".includes(text[text.length - 1])) {
    fail("entry text must be exactly one sentence");
  }
  const length = [...text].length;
  if (length < MIN_CHARS || length > MAX_CHARS) {
    fail(`entry text is ${length} characters, outside ${MIN_CHARS}-${MAX_CHARS}`);
  }
}

function main(): void {
  validateEntry(ENTRY);

  const outputDir = resolveOutputDir();
  // Create the folder if needed, but never clear it: the grader may
  // keep other files alongside our entry.
  mkdirSync(outputDir, { recursive: true });

  const target = join(outputDir, "entry.txt");
  writeFileSync(target, ENTRY, "utf8");

  console.log(`wrote ${[...ENTRY].length} characters to ${target}`);
}

main();
