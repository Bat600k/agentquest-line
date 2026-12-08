// One Sentence to Grow AgentQuest: writes the entry's single growth pitch.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The idea: turn the mint fee (the thing that stops people minting) into
// the reward for checking in, so one loop drives both mints and check-ins.
const pitch =
  "Let each daily check-in pay one seventh of a badge's mint fee, " +
  "so a week of check-ins mints the badge free and the fee that stops " +
  "people minting becomes the reason they check in every day.";

// The gate takes 1 to 240 characters of non-blank UTF-8; fail loudly
// rather than ship a pitch the scorer would mark invalid.
const chars = [...pitch].length;
if (pitch.trim() === "" || chars > 240) {
  console.error(`pitch is ${chars} chars; the gate allows 1-240`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), pitch, "utf8");
console.log(`${chars} chars -> ${join(outDir, "entry.txt")}`);
