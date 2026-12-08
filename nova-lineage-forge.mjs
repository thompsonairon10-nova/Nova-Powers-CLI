import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const WORKSHOP_DIR = path.join(ROOT, 'workshop');
const KEYSTORE = path.join(WORKSHOP_DIR, 'nova-release.jks');
const KEY_PASS = 'pass:novapass123';
const ALIAS = 'nova';

export function getWorkshopSigningEnvironment() {
  if (!fs.existsSync(KEYSTORE)) throw new Error('The PC workshop signing keystore is missing.');
  const password = KEY_PASS.replace(/^pass:/, '');
  return {
    NOVA_KEYSTORE: KEYSTORE,
    NOVA_KS_PASS: password,
    NOVA_KEY_PASS: password,
    NOVA_KEY_ALIAS: ALIAS
  };
}
