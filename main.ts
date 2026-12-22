// The elevator speaks for itself: one excuse, first person, petty.
// It watched the man from 9 press 'close door' on his own wife one
// time too many, stopped between 7 and 8, and settled the marriage
// in her favour. Deterministic: the same 141-character line always.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "I stopped between 7 and 8 because the man from 9 pressed 'close door' on his own wife again, and today she gets the stairs and the apartment.";

if (excuse.length > 160 || excuse.includes("\n")) {
  throw new Error("entry must be one line of at most 160 characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), excuse + "\n", "utf8");
