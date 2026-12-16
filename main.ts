// Technically True: The Late Excuse Open
// The excuse survives scrutiny because every clause can be true at once; the laugh is the second on-time train.
// The whole entry is the text below: the program writes it, unchanged and
// deterministic, to entry.txt in the output directory the grader provides
// (MAKEFUN_OUTPUT_DIR locally, /output in the sandbox).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "Sorry I'm late: my train ran perfectly on time. So did the one I actually boarded — it just went the wrong way, punctually.";

const cap = 180;
if (entry.length === 0 || entry.length > cap) {
  throw new Error(`entry must be 1..${cap} characters, got ${entry.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
