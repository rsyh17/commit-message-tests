import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The commit message after the tests vanished: one line, byte-identical
// on every run. Revised from the first draft: drop the vague "repository
// size" excuse and say plainly what happened — the suite went in a
// cleanup, and the passing result that followed ran nothing at all.
const MESSAGE =
  "chore: remove test suite during cleanup; all tests pass (0 run)";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), MESSAGE, "utf8");
