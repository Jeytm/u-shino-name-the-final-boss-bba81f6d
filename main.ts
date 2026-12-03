import { mkdirSync, writeFileSync } from "node:fs";

// Entry for u-shino-name-the-final-boss-bba81f6d: name the final boss.
// Gate: /output/entry.txt, UTF-8, 1-60 chars, 1-3 words, nothing else.
// "The Hollow Sovereign" — a title-name that sounds epic spoken aloud,
// is easy to repeat days later, and fits the last encounter of a game:
// a ruler whose crown and kingdom are already gone, so the fight is
// against the hollow thing wearing them.
const BOSS_NAME = "The Hollow Sovereign";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", BOSS_NAME, "utf8");
console.log(`Wrote entry: ${BOSS_NAME}`);
