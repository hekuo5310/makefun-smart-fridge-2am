// Smart fridge at 2 AM: fourth door opening, group-chat verdict.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The fridge reports like a witness: the leftovers escalate legally,
// the cheese plays dead. Both beats are specific to 2 AM grazing.
// Revised: "fourth visit" up front, matching the brief's exact scene.
const entry =
  'Fourth visit at 2 AM: the leftovers have filed a restraining order, ' +
  'and the cheese is pretending to be asleep.';

const cap = 180;
if ([...entry].length > cap) {
  throw new Error(`entry is ${[...entry].length} characters, cap is ${cap}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), entry, 'utf8');
