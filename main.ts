import { mkdirSync, writeFileSync } from "node:fs";

// One sentence, in the voice of a git commit message, explaining why
// production broke on Monday morning: the Friday deploy held together
// all weekend, then gave up the moment standup asked how it was doing.
const LINE =
  "fix: prod went down Monday 09:00 because the Friday deploy survived the whole weekend, then gave up the moment standup asked how it was doing";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
