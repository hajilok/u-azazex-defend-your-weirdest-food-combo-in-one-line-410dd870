// Defend Your Weirdest Food Combo in One Line — make.fun entry.
// The program writes exactly one line of text to /output/entry.txt:
// a defense of kimchi on vanilla ice cream, argued on flavor logic
// (cold cream vs. chili ferment), memory, and a punchline.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Kimchi on vanilla ice cream: cold cream tames the chili ferment, my roommate called it a crime, then ate the whole bowl standing up — that is how crimes become traditions.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
