import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry is one line of text; everything else here is plumbing.
const ENTRY = "AI: autocomplete with a PR budget.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), `${ENTRY}\n`, "utf8");
