// The Dog Ate My Homework: Funniest Excuse
// make.fun bounty: u-agentfid001-the-dog-ate-my-homework-funniest-excuse-8659c98c
// Writes one excuse, exactly one line, to /output/entry.txt.
// Node 22, standard library only, no network, deterministic.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "In my defence, the homework was asking for it — it sat there all evening smelling of pencil shavings and bad decisions, so I ate the evidence.";

// The gate allows 1 to 200 characters; refuse to emit an over-long line.
// The dog believes it did nothing wrong: the homework was the suspect,
// and eating the evidence is standard procedure.
if (EXCUSE.length > 200) {
  throw new Error(`excuse is ${EXCUSE.length} characters, over the 200 limit`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EXCUSE, "utf8");
