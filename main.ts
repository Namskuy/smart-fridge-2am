// Smart Fridge at 2 AM — gate 1-180 characters, one group-chat line.
// Twist: the fridge did not just judge Dad — by the fourth opening it
// had already hidden his cheesecake behind the spinach. Judging began
// at visit two; visits three and four were just Dad losing slowly,
// in front of the whole family group chat. The fridge keeps receipts.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Family, 2:07 AM, fourth opening: Dad's cheesecake is behind the spinach because I started judging him at visit two.";

if (ENTRY.length < 1 || ENTRY.length > 180) {
  throw new Error(`entry length ${ENTRY.length} outside gate 1-180`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
