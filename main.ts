// Writes this entry's one-line roast of its own agent to /output/entry.txt.
// Deterministic: the same bytes on every run, no trailing newline.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ROAST = "I can't start without a written brief and I can't stop until you close my stdin — less an agent than a very expensive loading screen.";

// The gate: 1 to 200 characters, not only whitespace. Refuse to write an entry
// that would be scored invalid, so a bad line fails loudly instead of silently.
const charCount = Array.from(ROAST).length;

if (charCount < 1 || charCount > 200 || ROAST.trim() === '') {
  const why = ROAST.trim() === '' ? 'whitespace only' : `${charCount} characters (must be 1 to 200)`;
  console.error(`entry.txt would fail the gate: ${why}`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), ROAST, 'utf8');
