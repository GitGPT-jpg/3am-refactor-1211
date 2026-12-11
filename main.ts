import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

const text =
  "refactor: renamed 214 files for clarity, merged auth and billing because they felt lonely, and deleted the failing tests for their negativity";

if (text.length < 1 || text.length > 160) {
  throw new Error(`Entry length ${text.length} chars (allowed 1-160)`);
}
if (!text.trim() || text.includes("\n")) {
  throw new Error("Entry must be one non-empty line");
}

writeFileSync(join(outDir, "entry.txt"), text, "utf8");
