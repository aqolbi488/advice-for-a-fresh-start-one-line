import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Tomorrow at breakfast, eat off the good plate you save for guests; a fresh start does not have to be earned.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
