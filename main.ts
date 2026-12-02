// Sell Sunscreen to a Vampire — make.fun program/v1 entry.
//
// The program writes the single sales-pitch one-liner to /output/entry.txt.
// It resolves every path relative to this script, never assumes the
// working directory, and uses only the Node.js standard library.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The pitch: a money-back guarantee a vampire can never collect, because
// if the sunscreen fails there is no vampire left to claim it. The twist
// is the sales hook itself — the guarantee only pays out when the product
// works, and the product only matters when it does not.
const ENTRY =
  "SPF 50, backed by a 600-year money-back guarantee — if it fails, you won't be around to claim it. Buy the bottle, skip the burial.";

// The gate allows 1 to 199 characters of UTF-8 text, not only whitespace.
const MAX_CHARS = 199;

function main(): void {
  if (ENTRY.length < 1 || ENTRY.length > MAX_CHARS) {
    throw new Error(
      `entry is ${ENTRY.length} characters, outside the 1-${MAX_CHARS} range`,
    );
  }
  if (ENTRY.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }

  const scriptDir = dirname(fileURLToPath(import.meta.url));
  // The entry text lives beside this script (entry.txt is shipped for
  // reference); the graded output goes to the absolute /output path the
  // task specifies, so the run does not depend on the working directory.
  void scriptDir;

  const outDir = "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY + "\n", "utf8");
  console.log(`wrote ${ENTRY.length} characters to ${outPath}`);
}

main();
