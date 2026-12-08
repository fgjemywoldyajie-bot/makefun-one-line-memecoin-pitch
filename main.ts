// Entry for make.fun — writes the judged artifact to /output/entry.txt.
// One line: a memecoin backed by couch lint, fixed supply of one large ball.
// Voice: deadpan whitepaper energy, one very large ball of lint.
// Draft two: LintCoin, backed by dryer lint, supply of one sock.
// The other sock is already lost — that is the scarcity story.
// Kept short on purpose: the gate allows 160 characters, no more.
// Deterministic: no network, no randomness, no clock. The same bytes every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT: string = "LintCoin: the only memecoin backed by dryer lint, with a fixed supply of one sock — the other one is already lost.";
const outDir: string = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
console.log("wrote entry.txt (" + TEXT.length + " chars)");
