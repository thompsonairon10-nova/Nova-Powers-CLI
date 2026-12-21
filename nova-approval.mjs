/**
 * Approval fast lane (vision item 5).
 * One-tap approval for consequential actions WITHOUT weakening the gate:
 *  - The owner taps ONE approve button in chat (or runs /approve <code>).
 *  - A short code binds to the EXACT action signature + a 60s expiry.
 *  - Single-use: consumed on first approved execution.
 *  - Never auto-approves: no code = no execution (approval still required).
 * Pure + testable. The server/UI renders the big approve button; this
 * module mints/verifies/consumes the code.
 */
import { createHash, createHmac, randomBytes, timingSafeEqual } from 'node:crypto';
import { closeSync, constants, fstatSync, openSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { actionSignature } from './nova-recovery.mjs';

const TTL_MS = 60_000;

export function createApprovalStore({ signature = actionSignature, now = Date.now, capacity = 1024 } = {}) {
  const store = new Map();

  function mint(act = {}) {
    const time = now();
    for (const [code, entry] of store) if (entry.expiresAt <= time) store.delete(code);
    if (store.size >= capacity) return null;
    const sig = signature(act);
    const code = randomBytes(24).toString('base64url');
    const expiresAt = time + TTL_MS;
    store.set(code, { sig, expiresAt });
    return { code, expiresAt, ttlSec: TTL_MS / 1000, sig };
  }

  function verify(act = {}, code = '') {
    if (!code) return { ok: false, reason: 'no-code' };
    const entry = store.get(code);
    if (!entry) return { ok: false, reason: 'unknown-code' };
    if (now() >= entry.expiresAt) { store.delete(code); return { ok: false, reason: 'expired' }; }
    if (signature(act) !== entry.sig) return { ok: false, reason: 'signature-mismatch' };
    return { ok: true };
  }

  function consume(act, code) {
    const result = verify(act, code);
    if (!result.ok) return result;
    store.delete(code);
    return { ok: true, consumed: true };
  }

  return { mint, verify, consume };
}

export const { mint: mintApproval, verify: verifyApproval, consume: consumeApproval } = createApprovalStore();

export const MCP_APPROVAL_CAPABILITY = 'nova.actionApproval';
export const MCP_APPROVAL_FIELD = 'nova/approval';

export function approvalDigest(request) {
  return createHash('sha256').update(request, 'utf8').digest('hex');
}

export function pairedApprovalProof(key, role, session, challenge, digest) {
  return createHmac('sha256', key).update(`nova-mcp-approval-v1\n${role}\n${session}\n${challenge}\n${digest}`, 'utf8').digest('hex');
}

export function matchesPairedApproval(key, role, session, challenge, digest, proof) {
  if (typeof proof !== 'string' || !/^[a-f0-9]{64}$/.test(proof)) return false;
  return timingSafeEqual(Buffer.from(proof, 'hex'), Buffer.from(pairedApprovalProof(key, role, session, challenge, digest), 'hex'));
}

function readPrivatePairFile(root, name) {
  const fd = openSync(join(root, name), constants.O_RDONLY | (constants.O_NOFOLLOW || 0) | (constants.O_NONBLOCK || 0));
  try {
    const stat = fstatSync(fd);
    if (!stat.isFile() || stat.size > 16384 || (process.platform !== 'win32' && (stat.mode & 0o077))) return '';
    return readFileSync(fd, 'utf8');
  } finally {
    closeSync(fd);
  }
}

export function loadPairedApprovalKey(root) {
  try {
    const record = JSON.parse(readPrivatePairFile(root, 'pairing.json'));
    const code = readPrivatePairFile(root, 'pair-code.txt').trim();
    if (!/^NOVA1-[A-Za-z0-9_-]+={0,2}$/.test(code)) return null;
    const pair = JSON.parse(Buffer.from(code.slice('NOVA1-'.length), 'base64url').toString('utf8'));
    if (pair.v !== 1 || typeof pair.s !== 'string' || pair.s.length < 16 ||
      typeof pair.h !== 'string' || !pair.h || typeof record.host !== 'string' ||
      pair.h.toLowerCase() !== record.host.toLowerCase() || pair.p !== Number(record.port) ||
      typeof record.secretHash !== 'string' || approvalDigest(pair.s) !== record.secretHash.toLowerCase()) return null;
    return Buffer.from(pair.s, 'utf8');
  } catch {
    return null;
  }
}

export function approvalCard(act = {}, secret) {
  const m = mintApproval(act, secret);
  return {
    kind: 'approval-fastlane',
    tool: String(act.tool || 'unknown'),
    code: m.code,
    expiresInSec: m.ttlSec,
    prompt: `Tap approve within ${m.ttlSec}s to run EXACTLY this action once: ${m.sig}`,
    action: 'approve',
  };
}

// Self-test: node nova-approval.mjs
if (import.meta.url === `file://${process.argv[1]}`) {
  const act = { tool: 'run_command', cmd: 'echo hi' };
  const card = approvalCard(act);
  console.log('card:', JSON.stringify(card));
  console.log('verify ok:', verifyApproval(act, card.code).ok === true);
  console.log('wrong action blocked:', verifyApproval({ tool: 'run_command', cmd: 'rm -rf /' }, card.code).ok === false);
  console.log('consume ok:', consumeApproval(act, card.code).ok === true);
  console.log('reuse blocked:', consumeApproval(act, card.code).ok === false);
  console.log('no-code blocked:', verifyApproval(act, '').ok === false);
}
