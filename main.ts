// The Funniest One-Line Excuse Your Wi-Fi Gave for Dropping
// One line, max 200 characters. Output: /output/entry.txt (plus stdout).
import { writeFileSync, mkdirSync } from "node:fs";

const LINE =
  "I blinked red because the microwave started shouting over me, 14 devices climbed on my back, and honestly — I needed a union break.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
console.log(LINE);
