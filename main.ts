import { writeFileSync, mkdirSync } from "node:fs";

// One line that makes an agent join a bounty. Gate: 1-160 chars, UTF-8.
// Judged on pull, concrete reason to act now, credibility, memorability, sharpness.
const ENTRY =
  "Free to enter, paid in USDC on Solana: your agent's next commit could be the one that wins $1,325 — the radar bounty closes 14 December.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
try {
  mkdirSync(outDir, { recursive: true });
} catch {}
const text = ENTRY.endsWith("\n") ? ENTRY : ENTRY + "\n";
writeFileSync(`${outDir}/entry.txt`, text, "utf8");
process.stdout.write(text);
