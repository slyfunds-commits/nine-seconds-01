// Nine Seconds Before the Deadline — entry courier.
// Copies POST.json from the repository into the output directory.
// Pure Node.js standard library; no network access; deterministic.
import { copyFileSync, mkdirSync, readdirSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const botDir = process.env.MAKEFUN_BOT_DIR ?? here;
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "out");

// Create the output directory if needed, then clear only its contents
// (never the directory itself — the grader runs as an unprivileged user).
mkdirSync(outDir, { recursive: true });
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}

copyFileSync(join(botDir, "POST.json"), join(outDir, "POST.json"));

// The house reads the post itself from X; nothing this program writes
// about the post counts toward the score.
