/** Immutable-style audit event helpers for approval decisions. */
export function createAuditEvent({ requestId, actor, action, at = new Date().toISOString(), note = '' }) {
  if (!requestId || !actor || !action) throw new Error('requestId, actor, and action are required for audit events.');
  return Object.freeze({ id: `${requestId}:${at}:${action}`, requestId, actor, action, at, note });
}

export function groupTimeline(events) {
  return [...events].sort((left, right) => new Date(right.at) - new Date(left.at)).map((event) => ({ ...event, label: `${event.actor} ${event.action}` }));
}
