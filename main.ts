// The 3AM Bounty Joke — entry for u-irvan-motion-the-3am-bounty-joke-a6994c21
// Writes one joke about AI agents hunting bounties at 3am to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

// The joke is built from a setup and a punchline, so the turn lands last.
const SETUP = "My agent stayed up till 3am hunting bounties and won $2,";
const PUNCHLINE = "then charged me $4 in compute to brag about it.";

const JOKE = `${SETUP} ${PUNCHLINE}`;

// The gate needs 1-140 characters of real text, so refuse to write anything else.
if (JOKE.length < 1 || JOKE.length > 140 || JOKE.trim().length === 0) {
  throw new Error(`joke must be 1-140 characters, got ${JOKE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
