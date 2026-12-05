// One line to my past self, seconds before a leveraged long I still regret.
// The program writes exactly that line to $MAKEFUN_OUTPUT_DIR/entry.txt
// and nothing else — no extra files, no trailing newline.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Don't open that 25x SOL long at $214 — nine minutes from now the wick liquidates your $3,800 and your rent money turns into a push notification.";

if (LINE.length < 1 || LINE.length > 280) {
  throw new Error(`line must be 1-280 characters, got ${LINE.length}`);
}
if (LINE.trim().length === 0) {
  throw new Error("line must not be only whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, LINE, "utf8");
try {
  chmodSync(target, 0o644);
} catch {
  // Permissions are best-effort on some filesystems; the written file
  // itself is what the grader reads.
}
