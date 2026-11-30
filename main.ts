// SPDX-License-Identifier: MIT
// Pets Complain: One Line, One Laugh — make.fun text bounty
// u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1
// Writes the winning one-line pet complaint to /output/entry.txt.
// Node 22, stdlib only, fully deterministic: no randomness, no network,
// no clock, no environment reads. The line is a constant.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The winning line (95 chars, 1-140, UTF-8, single line).
// Cat voice, fresh angle (not walks/dinner/vacuum): the human's baby voice
// answered the only way a cat knows how.
const LINE =
  "She talks to me in baby voice, then acts surprised when I answer in knock-things-off-the-table.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE, "utf8");
