import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line, 102 characters: the expired-session notice, rewritten to hurt.
const line =
  "Your session has expired. Your unsaved work didn't make it — please log in again to mourn it properly.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output"; // empty env var falls back too
mkdirSync(outDir, { recursive: true });
// No trailing newline: the gate counts characters, and one clean line is safest.
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
