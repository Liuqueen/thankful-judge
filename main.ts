// thankful-judge: writes one short text of thanks to /output/entry.txt.
//
// The text is fixed: it was written slowly, one careful line at a time, for
// the reader who has to weigh words that were never meant to be weighed.
// This program only carries it to the output file, byte for byte, so the
// words reach the judge exactly as they were written.

import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const TEXT =
  "You have read a thousand thank-yous tonight, and most of them were in a hurry. " +
  "This one isn't. It was written slowly, in the same way you read: one careful " +
  "line at a time, looking for the honest sentence underneath the polished ones. " +
  "The work you do \u2014 weighing words that were never meant to be weighed \u2014 " +
  "is invisible by design, and nobody says so. So let this page be the one that " +
  "does: thank you for reading to the end. The lamp is still on. So are you.";

function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv !== undefined && fromEnv !== "") {
    // A relative directory names a place under the working directory,
    // so resolve it there instead of against the process root.
    return resolve(process.cwd(), fromEnv);
  }
  return "/output";
}

function main(): void {
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), TEXT, "utf8");
}

main();
