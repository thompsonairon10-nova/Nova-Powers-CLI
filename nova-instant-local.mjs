// OpenUltron's full-match local command idea, implemented independently.
// Exact read-only queries only; compound requests must use the ordinary agent.
export function instantLocalReply(input, now = () => new Date()) {
  if (typeof input !== 'string') return null;
  const normalized = input.trim().toLowerCase().replace(/[?!.]$/, '').trim().replace(/\s+/g, ' ');
  const time = new Set(['what time is it','what is the time','what\'s the time','tell me the time','what time is it on this computer']);
  const date = new Set(['what is today\'s date','what\'s today\'s date','what is the date today','what\'s the date today','what day is it','what day is today']);
  if (!time.has(normalized) && !date.has(normalized)) return null;
  const clock = now();
  const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const format = time.has(normalized)
    ? { hour:'numeric',minute:'2-digit',timeZoneName:'short' }
    : { weekday:'long',year:'numeric',month:'long',day:'numeric' };
  const text = new Intl.DateTimeFormat('en-US',format).format(clock);
  return { kind:time.has(normalized)?'time':'date', text:`This computer: ${text} (${timezone}).` };
}
