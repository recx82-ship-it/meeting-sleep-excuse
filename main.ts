import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "Sorry — I was testing whether this meeting could run itself for five minutes, and honestly, it did great.";
const characters = [...excuse].length;
if (characters > 159) throw new Error(`excuse is ${characters} characters; gate is 160 with newline`);
if (excuse.includes("\n")) throw new Error("excuse must stay on one line");
const destination = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(destination, { recursive: true });
writeFileSync(join(destination, "entry.txt"), `${excuse}\n`);
