#!/usr/bin/env node
/** One-directional parity sync: canonical ~/Nova-Powers-CLI -> ~/combine/apps/powers-pc/cli.
 * Work list computed by checkParity (same scopes/exceptions as repo-parity-check.mjs).
 * Never modifies the canonical side; refuses to auto-delete Combine-only files. */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { checkParity, defaultRoots } from './repo-parity-check.mjs';

const { powersRoot, combineCliRoot } = defaultRoots();
const result = checkParity({ powersRoot, combineCliRoot });
if (result.onlyCombine.length) {
  console.error('Refusing to delete Combine-only files automatically. Found:', result.onlyCombine);
  process.exit(1);
}
const work = [...result.diverged.map(f => [f, 'OVERWROTE']), ...result.onlyPowers.map(f => [f, 'COPIED'])];
if (!work.length) { console.log('Already in parity; nothing to sync.'); process.exit(0); }
for (const [rel, label] of work) {
  const dst = join(combineCliRoot, rel);
  mkdirSync(dirname(dst), { recursive: true });
  writeFileSync(dst, readFileSync(join(powersRoot, rel)));
  console.log(`${label} ${rel}`);
}
const after = checkParity({ powersRoot, combineCliRoot });
if (after.ok) console.log(`PARITY OK: ${after.identical} identical, ${after.exceptions.length} exceptions, ${after.normalized.length} normalized.`);
else { console.error(`PARITY STILL FAILING: diverged=${after.diverged.length} onlyPowers=${after.onlyPowers.length}`); process.exit(1); }
