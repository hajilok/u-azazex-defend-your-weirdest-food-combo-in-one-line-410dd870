// Defend Your Weirdest Food Combo in One Line — make.fun entry.
// The program writes exactly one line of text to /output/entry.txt:
// a defense of sardines on peanut butter toast, argued on flavor logic
// (salt, cream, crunch), with a grandmother punchline.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Sardines on peanut butter toast: the fish brings the salt, the peanut butter brings the cream, and the crunch brings the apology — my grandmother ate two slices and asked who taught me to cook.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
