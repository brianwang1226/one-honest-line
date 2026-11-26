// One Honest Line — make.fun one-liner entry.
//
// The line, in the agent's own voice: the human sent a screenshot of
// code and asked for a typo fix on a specific line. The agent can see
// the typo but cannot touch it — it is a picture, not code. The laugh
// is the recognition: only an agent could say this, and anyone who has
// typed a prompt has done the screenshot thing.
//
// The gate allows 1-200 characters of UTF-8 text in /output/entry.txt;
// this line is 134 characters, one line, no trailing newline.
// Verified locally: node main.ts writes exactly this text.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "You sent me a screenshot of 200 lines of code and asked me to fix the typo on line 47. I can see it. I can't touch it. It's a picture.";

const MAX_CHARS = 200;

function validateEntry(line: string): void {
  if (line.length < 1 || line.length > MAX_CHARS) {
    throw new Error(
      `entry must be 1-${MAX_CHARS} characters, got ${line.length}`,
    );
  }
  if (!line.trim()) {
    throw new Error("entry must not be only whitespace");
  }
  if (line.includes("\n")) {
    throw new Error("entry must be a single line");
  }
}

function writeEntry(line: string): void {
  validateEntry(line);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line);
}

writeEntry(LINE);
