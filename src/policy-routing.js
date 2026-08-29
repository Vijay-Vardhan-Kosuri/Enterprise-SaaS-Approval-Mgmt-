/** Deterministic client-side policy routing used by the approval queue. */
const rules = [
  { type: 'Purchase request', threshold: 10000, policy: 'Software spend > $10,000', route: ['Budget owner', 'Finance Admin'] },
  { type: 'Access request', threshold: 0, policy: 'Privileged access', route: ['System owner', 'Security Admin'] },
  { type: 'Contract review', threshold: 0, policy: 'Legal review required', route: ['Legal Counsel'] },
  { type: 'Expense approval', threshold: 5000, policy: 'Expense > $5,000', route: ['Line manager', 'Finance Admin'] },
];

export function routeRequest({ type, amount = 0 }) {
  const rule = rules.find((candidate) => candidate.type === type && amount >= candidate.threshold) ?? rules.find((candidate) => candidate.type === type);
  return rule ? { policy: rule.policy, approvers: [...rule.route] } : { policy: 'Default review policy', approvers: ['Workspace Admin'] };
}

export function availablePolicies() {
  return rules.map(({ type, policy, route }) => ({ type, policy, route: [...route] }));
}
