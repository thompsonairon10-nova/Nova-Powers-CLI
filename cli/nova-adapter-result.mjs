// A partial assistant response is still a failed turn when its process exits
// nonzero or reports a timeout/spawn error.
export function adapterTurnFailed({ rc = 0, error = '' } = {}) {
  return rc !== 0 || Boolean(error);
}
