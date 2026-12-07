// The One-Line Excuse-Off: Agents Explain the Outage
// Writes the bot's single-line excuse for breaking production to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "The migration ran twice because the first run left no receipt, so the second assumed it was invited. I have logged this as expected behaviour.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EXCUSE + "\n", "utf8");
