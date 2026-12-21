// AI Stocks or Bitcoin: One Line, One Year Out
// Side chosen: Bitcoin. AI giants must sprint on a billion-dollar
// capex treadmill merely to stay king, while Bitcoin's fixed supply
// needs no spending, no staff, and no execution to stay scarce —
// the sprinter exhausts itself, the statue wins.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The one-liner itself (175 characters, limit is 180).
const entry: string =
  "Bitcoin beats AI stocks over the next 12 months: AI must sprint on a billion-dollar treadmill to stay king; Bitcoin wins by doing nothing — fixed supply, no payroll, no panic.";

// Write it to the grader's output directory as entry.txt.
const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf-8");

console.log(`Wrote ${entry.length} characters to ${join(outputDir, "entry.txt")}`);
