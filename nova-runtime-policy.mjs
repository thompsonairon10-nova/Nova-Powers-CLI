// Pure policy helpers used by the existing controller. No worker or network I/O.
const STOP = new Set('the and for with that this from what your have into about please could would should'.split(' '));
// Compact offline concept vocabulary. Keep exact matches as an additional signal.
const concepts = new Map();
for (const row of `automobile car cars vehicle automobiles
fix fixes fixed fixing repair repairs repaired repairing resolve resolved
build compile compilation compiling rebuild rebuilding compiled built
install installed installation deploy deployment
crash crashes crashing crashed exception
failure failed error errors failures failing
phone handset smartphone mobile device
computer laptop desktop mac macbook
remember recall recollect remembered memory memories
sync synchronize synchronization syncing
connect connected connection reconnect connectivity
voice speech speaking speak talk
hearing hear listening listen microphone mic
repository repositories repo repos
test tests verify verification tested testing
restore revert rollback undo
slow latency sluggish delay
fast speed faster performance
folder directory directories folders
save store saved stored
buy purchase bought purchased
home house residence
doctor physician
color colour
favorite favourite preferred
job task work
message messages chat conversation
picture photo image
sound audio
internet network networking
start launch open startup
stop cancel halt
remove delete erase
backup snapshot
battery powercell
wifi wireless
bug defect issue problem
password passcode`.split('\n')) {
  const group = row.split(' ');
  for (const word of group) concepts.set(word, group[0]);
}
export function expandTerms(words) {
  return words.flatMap(word => concepts.has(word) ? [word, '@'+concepts.get(word)] : [word]);
}
export function safeMemory(text) {
  return !/(?:password|passcode|api[_ -]?key|secret|token|authorization|credential)\s*["']?\s*[:=]|\bbearer\s+|-----BEGIN .*PRIVATE KEY|\b(?:sk-|ghp_|github_pat_|xpl_)[\w-]{10,}/i.test(text);
}
function terms(text) {
  return [...new Set(expandTerms(String(text || '').toLowerCase().match(/[a-z0-9_]{3,}/g) || []))].filter(x => !STOP.has(x));
}

export function executionLane(input, failures = 0) {
  if (failures >= 2) return 'deep';
  const text = String(input || '').trim();
  if (/\b(architecture|cross[- ]system|complex|multi[- ]agent|migration|root cause|endurance)\b/i.test(text)) return 'deep';
  if (text.length < 100 && /^(hi|hello|hey|thanks|thank you|good morning|what is|who is)\b/i.test(text)
      && !/\b(file|code|build|run|install|fix|debug|project|repository|repo|phone|computer)\b/i.test(text)) return 'fast';
  return 'work';
}

export function runtimeBudget(lane, { freeBytes, totalBytes, loadPerCpu } = {}) {
  const memoryPressure = Number.isFinite(freeBytes) && Number.isFinite(totalBytes) && totalBytes > 0
    && (freeBytes < 512 * 1024 ** 2 || freeBytes / totalBytes < 0.08);
  const cpuPressure = Number.isFinite(loadPerCpu) && loadPerCpu > 0.9;
  const budgets = {
    fast: { contextTokens: 8000, effort: 'low', outputTokens: 1200 },
    work: { contextTokens: 24000, effort: 'medium', outputTokens: 4000 },
    deep: { contextTokens: 32000, effort: 'high', outputTokens: 4000 },
  };
  return { ...(budgets[lane] || budgets.work), parallelReads: memoryPressure || cpuPressure ? 1 : 2 };
}

export function relevantFacts(facts, query, limit = 8) {
  const words = new Set(terms(query));
  if (!words.size || !facts || typeof facts !== 'object') return [];
  return Object.entries(facts)
    .filter(([key]) => !/key|token|secret|password|credential|authorization/i.test(key))
    .map(([key, value]) => {
      const text = typeof value?.value === 'string' ? value.value : JSON.stringify(value?.value ?? value);
      if (!text || !safeMemory(text)) return { score: 0 };
      const score = terms(key + ' ' + text).filter(w => words.has(w)).length;
      return { key, text, score };
    })
    .filter(x => x.score > 0)
    .sort((a, b) => b.score - a.score || a.key.localeCompare(b.key))
    .slice(0, Math.max(0, Math.min(24, limit)));
}
