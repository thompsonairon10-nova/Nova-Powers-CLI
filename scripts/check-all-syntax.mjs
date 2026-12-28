import { readdir } from 'node:fs/promises';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const root = fileURLToPath(new URL('../', import.meta.url));
const ignored = new Set(['.git', 'node_modules', 'coverage', 'dist', 'build']);
const files = [];

async function walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (entry.isDirectory() && ignored.has(entry.name)) continue;
    const path = join(dir, entry.name);
    if (entry.isDirectory()) await walk(path);
    else if (entry.isFile() && /\.(?:mjs|cjs|js)$/.test(entry.name)) files.push(path);
  }
}

await walk(root);
files.sort();
let failed = 0;
for (const file of files) {
  const result = spawnSync(process.execPath, ['--check', file], { encoding: 'utf8' });
  if (result.status === 0) console.log(`PASS ${relative(root, file)}`);
  else {
    failed++;
    console.error(`FAIL ${relative(root, file)}\n${result.stderr || result.error || `exit ${result.status}`}`);
  }
}
console.log(`\nSyntax: ${files.length - failed} passed, ${failed} failed, ${files.length} total`);
process.exitCode = failed ? 1 : 0;
