import test from 'node:test';
import assert from 'node:assert/strict';
import { approvalReferences, findReference, moduleId } from '../src/approval-domain/approval-reference-001.js';

test('approval domain module exposes a stable module identifier', () => {
  assert.equal(moduleId, 'access-control-001');
});

test('approval reference catalog contains policy metadata', () => {
  assert.equal(approvalReferences.length, 100);
  assert.equal(approvalReferences[0].active, true);
  assert.ok(approvalReferences[0].policyKey.startsWith('access-control.'));
});

test('findReference returns a matching policy or null', () => {
  assert.equal(findReference('REF-000001')?.id, 'REF-000001');
  assert.equal(findReference('REF-999999'), null);
});
