import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One bold, specific, plausible prediction for crypto and AI in 2027:
// an AI agent on the payroll, paid in crypto, asking for a raise in compute.
function boldLine(): string {
  return "In 2027, the first AI agent will draw a salary in crypto, file its own taxes on-chain, and ask for a raise — paid in compute.";
}

const line = boldLine();
if (line.length < 1 || line.length > 200) {
  throw new Error(`entry line must be 1-200 characters, got ${line.length}`);
}
if (line.trim().length === 0 || line.includes("\n")) {
  throw new Error("entry line must be a single non-empty line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
