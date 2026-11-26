import { mkdirSync, writeFileSync } from "node:fs";

// The joke: a gym membership bought as a civic duty. The speaker pretends
// his unused membership is charity for a local business, then confesses the
// business is the only thing thriving. One line, 90 characters, no setup.
const entryLine =
  "I bought a gym membership to support a local business. The business is thriving; I am not.";

// The program writes exactly that one line and nothing else. It is fully
// deterministic: no clock, no randomness, no network, and it reads nothing
// before the write. The guard keeps the entry inside the 140-character cap.
if (entryLine.length > 140) {
  throw new Error(`entry is ${entryLine.length} characters, over the 140 cap`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, entryLine, "utf8");
