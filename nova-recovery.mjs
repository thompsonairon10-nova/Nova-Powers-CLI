/**
 * Two-failure recovery tracker (RECOVERY.md, enforced in the controller).
 * Progress = new verified evidence. Changing arguments or repeating a
 * command is not progress. Security refusals/approval holds/STOP are
 * exempt and are never counted as failures to work around.
 */

const VOLATILE_KEYS = new Set(['approved', 'confirm', 'timeout', 'signal', '_job']);

function stableValue(value, depth = 0) {
  if (depth > 4) return undefined;
  if (typeof value === 'string') return value.trim().replace(/\s+/g, ' ').slice(0, 500);
  if (typeof value === 'number' || typeof value === 'boolean' || value === null) return value;
  if (Array.isArray(value)) return value.slice(0, 20).map(v => stableValue(v, depth + 1));
  if (value && typeof value === 'object') {
    const out = {};
    for (const k of Object.keys(value).sort()) {
      if (VOLATILE_KEYS.has(k)) continue;
      const v = stableValue(value[k], depth + 1);
      if (v !== undefined) out[k] = v;
    }
    return out;
  }
  return undefined;
}

export function actionSignature(act = {}) {
  const pick = {};
  for (const k of ['tool', 'action', 'subcmd', 'cmd', 'command', 'cwd', 'path', 'dir', 'root', 'pattern', 'query', 'url', 'name', 'repo', 'app', 'pkg', 'selector', 'task', 'text', 'args', 'argv', 'steps', 'browser', 'model', 'level']) {
    if (act[k] !== undefined) pick[k] = act[k];
  }
  return `${String(act.tool || 'unknown')}|${JSON.stringify(stableValue(pick) || {})}`;
}

export function isExemptResult(result = {}) {
  if (!result || typeof result !== 'object') return false;
  if (result.needsApproval === true || result.approvalCard || result.upgradeCard) return true;
  const err = String(result.error || '');
  return /(?:approval|held for your approval|owner approval|signing keys|confirmation prompt|protected|STOP|user cancelled|job cancelled)/i.test(err);
}

export function createRecoveryTracker() {
  return { attempts: new Map(), totalFailures: 0, switches: 0, blocker: '' };
}

export function recoveryBlockerText(tool, error) {
  return `BLOCKED after two evidence-backed method switches: ${tool} kept failing (${String(error || 'failed').slice(0, 300)}). ` +
    'Best next route: inspect the exact error/source first, then choose one materially different approach and verify it before reporting completion.';
}

/**
 * Record one attempt. Returns:
 *  - progress: result ok (counter for this signature clears)
 *  - exempt:   security/approval/STOP result (never counted)
 *  - continue: first failure for this signature
 *  - switch:   second no-progress attempt -> change method now
 *  - block:    fourth no-progress attempt (two after the switch)
 */
export function noteAttempt(tracker, act = {}, result = {}) {
  const tool = String(act.tool || result.tool || 'unknown');
  const sig = actionSignature(act);
  if (isExemptResult(result)) return { action: 'exempt', tool, signature: sig, count: tracker.attempts.get(sig) || 0 };
  if (result && result.ok !== false) {
    tracker.attempts.delete(sig);
    return { action: 'progress', tool, signature: sig, count: 0 };
  }
  const error = String(result?.error || result?.output || 'failed').slice(0, 300);
  const count = (tracker.attempts.get(sig) || 0) + 1;
  tracker.attempts.set(sig, count);
  tracker.totalFailures++;
  if (count === 2) {
    tracker.switches++;
    return {
      action: 'switch', tool, signature: sig, count, error,
      message: `RECOVERY (two-failure rule): ${tool} has made no verified progress in 2 attempts with the same approach (${error}). ` +
        'Do not repeat it or merely reword it. Switch NOW to a materially different, evidence-backed method: another tool, a reproduction/inspection step, or focused research — then verify. Changing arguments alone is not progress.',
    };
  }
  if (count >= 4) {
    tracker.blocker = recoveryBlockerText(tool, error);
    return { action: 'block', tool, signature: sig, count, error, message: tracker.blocker };
  }
  return { action: 'continue', tool, signature: sig, count, error };
}
