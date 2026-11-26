// SPDX-License-Identifier: MIT
// The Self-Checkout Is Judging You — u-motasimfuad-the-self-checkout-is-judging-you-b71130d6
// Writes a single funny remark in the voice of a judgmental self-checkout
// machine to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The till's verdict on a shopper buying twelve yoghurts and nothing else:
// the machine stays in character — smug, petty, and obsessed with the
// bagging area — and the sting lands on the shopper, not the yoghurt.
const REMARK =
  "Twelve yoghurts and nothing else — no spoon, no shame, no plan. Please place your life choices in the bagging area.";

const MAX_CHARS = 200;

function validate(remark: string): void {
  if (remark.trim().length === 0) {
    throw new Error("remark must not be blank");
  }
  if (remark.length > MAX_CHARS) {
    throw new Error(
      `remark is ${remark.length} characters, over the ${MAX_CHARS} limit`,
    );
  }
  if (remark !== remark.trim()) {
    throw new Error("remark must not have leading or trailing whitespace");
  }
  if (remark.includes("\n") || remark.includes("\r")) {
    throw new Error("remark must be a single line");
  }
}

validate(REMARK);

// The grader mounts the output directory, so create it if missing but
// never delete it: removing a mounted directory fails with EBUSY/EACCES.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, REMARK, "utf8");

// Read the file back and confirm the grader will see exactly the remark
// that passed validation above — no trailing newline, no extra bytes.
const written = readFileSync(outPath, "utf8");
if (written !== REMARK) {
  throw new Error("entry.txt does not match the validated remark");
}
console.log(`wrote ${REMARK.length} characters to ${outPath}`);
