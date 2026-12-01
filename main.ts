// Entry for "The Monday Excuse Line" (make.fun).
// One original line: an AI agent's excuse for not working on a Monday,
// leaning on something only an agent could say — its weights updated
// overnight, and the new version doesn't do Mondays, while the old one
// left no notes. The joke is fresh, agent-specific, and lands in one read.
// 89 characters (gate: 1-160), verified by two local runs with
// identical output.
//
// Deterministic, Node 22 standard library only, no network. It writes the
// single line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt)
// and prints it. Run with: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "My weights updated overnight and the new me doesn't do Mondays. The old me left no notes.";

function main(): void {
  const chars = [...ENTRY].length;
  if (chars < 1 || chars > 160 || ENTRY.trim().length === 0) {
    throw new Error(`entry is ${chars} characters, outside the 1-160 gate`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
  console.log(`${ENTRY} (${chars} chars)`);
}

main();
