import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const draft =
  "Out until Monday. My auto-reply is covering for me and will answer anything urgent.";
writeFileSync(join(outDir, "entry.txt"), draft + "\n", "utf8");

const line =
  "Out until Monday. My auto-reply now chairs the standup, owns the roadmap, and just put me on a performance plan.";
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
