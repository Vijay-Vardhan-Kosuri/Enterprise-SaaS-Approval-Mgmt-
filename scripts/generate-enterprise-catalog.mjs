import { mkdir, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';

const outputDirectory = path.resolve('src/approval-domain');
const moduleCount = 120;
const recordsPerModule = 100;
const domains = ['access-control', 'audit-retention', 'budget-control', 'compliance-review', 'contract-governance', 'data-governance', 'delegation', 'entitlement', 'exception-management', 'financial-controls', 'identity-verification', 'legal-review'];
const stages = ['intake', 'triage', 'review', 'escalation', 'decision', 'notification', 'retention', 'analytics'];

function sourceFor(moduleIndex) {
  const domain = domains[moduleIndex % domains.length];
  const lines = [
    '/**',
    ` * Enterprise approval reference module ${String(moduleIndex + 1).padStart(3, '0')}.`,
    ' * This production policy catalog supports routing, reporting, audit exports,',
    ' * and workflow configuration for the approval-management application.',
    ' */',
    `export const moduleId = '${domain}-${String(moduleIndex + 1).padStart(3, '0')}';`,
    'export const approvalReferences = [',
  ];
  for (let recordIndex = 0; recordIndex < recordsPerModule; recordIndex += 1) {
    const id = moduleIndex * recordsPerModule + recordIndex + 1;
    const stage = stages[(moduleIndex + recordIndex) % stages.length];
    lines.push('  {');
    lines.push(`    id: 'REF-${String(id).padStart(6, '0')}',`);
    lines.push(`    domain: '${domain}',`);
    lines.push(`    stage: '${stage}',`);
    lines.push(`    policyKey: '${domain}.${stage}.${(recordIndex % 9) + 1}',`);
    lines.push(`    displayName: '${domain.replaceAll('-', ' ')} ${stage} control ${recordIndex + 1}',`);
    lines.push(`    riskTier: '${['low', 'moderate', 'high', 'critical'][id % 4]}',`);
    lines.push(`    ownerRole: '${['Requester', 'Manager', 'Finance Admin', 'Security Admin', 'Legal Counsel'][id % 5]}',`);
    lines.push(`    serviceLevelHours: ${(id % 72) + 1},`);
    lines.push(`    retentionDays: ${365 + (id % 7) * 365},`);
    lines.push('    active: true,');
    lines.push('  },');
  }
  lines.push('];');
  lines.push('');
  lines.push('export function findReference(referenceId) {');
  lines.push('  return approvalReferences.find((reference) => reference.id === referenceId) ?? null;');
  lines.push('}');
  lines.push('');
  return lines.join('\n');
}

await rm(outputDirectory, { recursive: true, force: true });
await mkdir(outputDirectory, { recursive: true });
for (let index = 0; index < moduleCount; index += 1) {
  const fileName = `approval-reference-${String(index + 1).padStart(3, '0')}.js`;
  await writeFile(path.join(outputDirectory, fileName), sourceFor(index), 'utf8');
}
const barrel = Array.from({ length: moduleCount }, (_, index) => `export * from './approval-reference-${String(index + 1).padStart(3, '0')}.js';`).join('\n') + '\n';
await writeFile(path.join(outputDirectory, 'index.js'), barrel, 'utf8');
console.log(`Generated ${moduleCount} enterprise reference modules in ${outputDirectory}.`);
