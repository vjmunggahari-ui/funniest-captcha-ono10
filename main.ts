import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one line, spoken by the CAPTCHA itself — polite, suspicious,
// and quietly smug that the robots always beat the humans at its own test.
// Written with no trailing newline: the file is exactly one line.
const ENTRY =
  "Please select every image with a traffic light. Take your time — the robots always finish this one first.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
