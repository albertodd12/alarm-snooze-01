// Alarm Clock Excuse — entry program (Node 22).
// Alarm's own voice: rang at seven, snoozed nine times, resigned.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I rang at seven, you snoozed me nine times, so I took the hint and let your dreams finish the meeting without you.";

// Gate guard: UTF-8 text of 1-200 characters, one line.
if (LINE.trim().length === 0 || LINE.length > 200) {
  throw new Error(`entry.txt would fail the gate: ${LINE.length} characters`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry.txt would fail the gate: not one line");
}
if (!LINE.includes("snoozed me nine times")) {
  throw new Error("entry.txt would fail the brief: snooze beat missing");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output"; // judge reads entry.txt here
mkdirSync(outDir, { recursive: true });
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
