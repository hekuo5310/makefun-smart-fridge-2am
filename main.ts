// The Cheese Is Pretending — entry for u-bryanphan-what-your-smart-fridge-judges-you-for-at-0e7ee054
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry = 'Fourth visit at 2 AM: the leftovers have filed a restraining order, and the cheese is pretending to be asleep.';
const cap = 180;
if ([...entry].length > cap) throw new Error(`entry over ${cap} characters`);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), entry, 'utf8');
