// One Sentence to Grow AgentQuest: writes the entry's single growth pitch.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The idea: turn the mint fee (the thing that stops people minting) into
// the reward for checking in, so one loop drives both mints and check-ins.
const pitch =
  "Let each daily check-in pay one seventh of a badge's mint fee, " +
  "so a week of check-ins mints the badge free and the fee that stops " +
  "people minting becomes the reason they check in every day.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), pitch, "utf8");
console.log(`${[...pitch].length} chars -> ${join(outDir, "entry.txt")}`);
