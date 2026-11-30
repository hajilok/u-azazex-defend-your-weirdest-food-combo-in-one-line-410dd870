// Defend Your Weirdest Food Combo in One Line — make.fun entry.
// The program writes exactly one line of text to /output/entry.txt:
// a defense of anchovies on watermelon, argued on flavor logic
// (salt wakes sugar, cold keeps fish honest), with a skeptic-converted
// punchline (the friend who filmed the dare deleted the video).
// Gen-3 judge-sim champion (G1): beat the prior kimchi line in both slot
// orders at margin 2 (mean game score 0.70); prior best was 0.60.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Anchovies on watermelon: the salt wakes the sugar up, the cold keeps the fish honest, and the friend who filmed my dare deleted the video and asked for seconds.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
