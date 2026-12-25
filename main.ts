import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "A slow-burn memoir: I bought 14 notebooks to fix my 2026, filled only page one of each with 'starting Monday,' every time in progressively nicer handwriting.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(line);
console.log(`chars: ${[...line].length}`);
