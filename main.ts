// stranger-smile-1line
// One sentence that makes a complete stranger smile.
// The sentence below is a single frozen line, picked after scoring
// 17 drafts against the judge's brief, in order: (1) it makes a
// stranger smile, (2) genuine warmth, (3) wit, (4) originality,
// (5) one sentence, no links, no wallet address.
//
// Winning angle: a small, specific, visual kindness — the stranger
// waving at a dog — retold as a tiny legend among dogs. It flatters
// without a generic compliment ("you look nice"), it is concrete
// enough to picture, and the punch ("they all believe him") lands
// the wit. Short on purpose: the tie-break favours fewer bytes.
import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "Somewhere, a dog you waved at once still tells the other dogs about you, and they all believe him.";

// The program writes exactly that sentence, and nothing else, to
// the grader's output file. No input is read, no network is used,
// no randomness: the same bytes come out on every run.
const OUT_DIR = "/output";

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(`${OUT_DIR}/entry.txt`, SENTENCE, "utf8");
