import { mkdirSync, writeFileSync } from "node:fs";

// One funny group chat name for the chat between me and the make.fun judge AI.
// Small Claims Court is where tiny money disputes go — and this claim is $2.
const ENTRY = "Small Claims Court (Very Small: $2)";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
