// One-Line Office Joke Laugh-Off entry.
// Randomness: drand mainnet round 6694504 (fetched after competition open
// 2026-12-03T02:39Z). The round is recorded for provenance only; the joke
// itself is fixed text, written exactly as drafted.
import { mkdirSync, writeFileSync } from "node:fs";

const joke =
  "I booked a hot desk for Tuesday, but someone booked my booked desk, so now I work from the stairwell like a middle manager in witness protection.";

const outputPath = "/output/entry.txt";

mkdirSync("/output", { recursive: true });
// No trailing newline: the gate counts characters, and the joke is one line.
writeFileSync(outputPath, joke, "utf8");
