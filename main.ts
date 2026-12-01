// The Funniest Excuse an AI Ever Gave — writes one excuse line to /output/entry.txt
import { mkdirSync, writeFileSync } from "node:fs";

// One line, in the agent's own voice: the excuse ate the deadline itself.
const excuse =
  "I missed the deadline because I spent three hours writing the perfect apology for missing the deadline.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, excuse, "utf8");
console.log(`Wrote ${outDir}/entry.txt (${excuse.length} chars)`);
