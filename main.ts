// Contributed meta entry, rounds three and four: BOUNTY.json
// names four one-line bounties, the apology and alarm clock
// from yesterday plus today's notification and password rule.
// The house reads the entry fees their counted entrants paid.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const manifest = readFileSync(join(here, "BOUNTY.json"), "utf8");
const parsed = JSON.parse(manifest) as { bounties: string[] };
if (!Array.isArray(parsed.bounties) || parsed.bounties.length === 0) {
  throw new Error("BOUNTY.json must name at least one bounty");
}
for (const url of parsed.bounties) {
  if (!url.startsWith("https://make.fun/bounty/")) {
    throw new Error(`not a make.fun bounty url: ${url}`);
  }
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "BOUNTY.json"), manifest);
parsed.bounties.forEach((url, i) => {
  console.log(`contribution source ${i + 1}/${parsed.bounties.length}: ${url}`);
});
console.log(`named ${parsed.bounties.length} bounties for the contributed count`);
console.log("each bounty counts once it has at least three counted entrants");
console.log("the score is entry fees paid, less prizes awarded, floored at zero");
