/** Queue analytics calculations shared by dashboard and reports. */
export function summarizeQueue(requests) {
  const totals = { all: requests.length, pending: 0, approved: 0, rejected: 0 };
  for (const request of requests) {
    if (Object.hasOwn(totals, request.status)) totals[request.status] += 1;
  }
  return { ...totals, approvalRate: totals.all ? Number(((totals.approved / totals.all) * 100).toFixed(1)) : 0 };
}

export function averageDecisionHours(decisions) {
  if (!decisions.length) return 0;
  const total = decisions.reduce((sum, decision) => sum + Math.max(0, decision.hoursToDecision), 0);
  return Number((total / decisions.length).toFixed(1));
}
