import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Sorry — I was testing whether this meeting could run itself for five minutes, and honestly, it did great.";
if ([...line].length > 159 || line.includes("\n")) {
  throw new Error(`line is ${[...line].length} characters, gate is 160 with newline`);
}
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n");
