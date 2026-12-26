#!/usr/bin/env node
'use strict';

/**
 * Tests for Blackline Digital Phase 004 validation logic.
 * Plain Node.js (no external test framework) to avoid unnecessary dependencies.
 */

const assert = require('assert');
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const REPO_ROOT = path.resolve(__dirname, '..');

let passCount = 0;
let failCount = 0;

function test(name, fn) {
  try {
    fn();
    passCount += 1;
    console.log(`[PASS] ${name}`);
  } catch (e) {
    failCount += 1;
    console.log(`[FAIL] ${name}: ${e.message}`);
  }
}

function readRepoFile(rel) {
  return fs.readFileSync(path.join(REPO_ROOT, rel), 'utf8');
}

const DELIVERABLES = [
  'BLACKLINE_IDENTITY_ARCHITECTURE.md',
  'BLACKLINE_PRINCIPAL_AND_IDENTITY_MODEL.md',
  'BLACKLINE_AUTHENTICATION_ARCHITECTURE.md',
  'BLACKLINE_SESSION_SECURITY_STANDARD.md',
  'BLACKLINE_MFA_AND_PASSKEY_ARCHITECTURE.md',
  'BLACKLINE_ROLE_BASED_ACCESS_CONTROL.md',
  'BLACKLINE_POLICY_BASED_AUTHORISATION_MODEL.md',
  'BLACKLINE_PERMISSION_AND_SCOPE_CATALOGUE.md',
  'BLACKLINE_WORKFORCE_IDENTITY_ARCHITECTURE.md',
  'BLACKLINE_WORKFORCE_ONBOARDING_AND_OFFBOARDING.md',
  'BLACKLINE_OPERATING_MODE_ACCESS_INTEGRATION.md',
  'BLACKLINE_AI_AGENT_IDENTITY_STANDARD.md',
  'BLACKLINE_SERVICE_AND_INTEGRATION_IDENTITY_STANDARD.md',
  'BLACKLINE_DELEGATION_AND_APPROVAL_MODEL.md',
  'BLACKLINE_ACCESS_REVIEW_GOVERNANCE.md',
  'BLACKLINE_IDENTITY_AUDIT_AND_EVENT_MODEL.md',
  'BLACKLINE_IDENTITY_DATA_SCHEMA.md',
  'BLACKLINE_IDENTITY_API_CONTRACTS.md',
  'BLACKLINE_IDENTITY_THREAT_MODEL.md',
  'BLACKLINE_IDENTITY_TESTING_STANDARD.md',
  'PHASE_004_COMPLETION_REPORT.md',
];

test('all 21 Phase 004 deliverables exist', () => {
  for (const d of DELIVERABLES) {
    assert.ok(fs.existsSync(path.join(REPO_ROOT, d)), `Missing deliverable: ${d}`);
  }
  assert.strictEqual(DELIVERABLES.length, 21);
});

test('identity SQL DDL defines identity tables', () => {
  const content = readRepoFile('schemas/identity-data-model.sql');
  const createCount = (content.match(/CREATE TABLE IF NOT EXISTS/g) || []).length;
  assert.ok(createCount >= 10, `Expected >= 10 tables, found ${createCount}`);
  assert.ok(/CREATE TABLE IF NOT EXISTS identities/.test(content), 'Missing identities');
  assert.ok(/CREATE TABLE IF NOT EXISTS sessions/.test(content), 'Missing sessions');
  assert.ok(/CREATE TABLE IF NOT EXISTS roles/.test(content), 'Missing roles');
  assert.ok(/CREATE TABLE IF NOT EXISTS permissions/.test(content), 'Missing permissions');
  assert.ok(/CREATE TABLE IF NOT EXISTS invitations/.test(content), 'Missing invitations');
  assert.ok(/CREATE TABLE IF NOT EXISTS delegations/.test(content), 'Missing delegations');
});

test('identity SQL DDL uses soft deletion and RESTRICT foreign keys', () => {
  const content = readRepoFile('schemas/identity-data-model.sql');
  assert.ok(/deleted_at TIMESTAMPTZ NULL/.test(content), 'Missing soft deletion column');
  assert.ok(/ON DELETE RESTRICT/.test(content), 'Missing RESTRICT foreign keys');
});

test('identity migration marked as design-only', () => {
  const content = readRepoFile('schemas/migrations/0002_identity_schema.sql');
  assert.ok(/NOT executed/.test(content) || /design only/i.test(content), 'Migration not marked as design-only');
});

test('identity OpenAPI contract is valid', () => {
  const content = readRepoFile('apis/identity.openapi.yaml');
  assert.ok(/^openapi:\s*3\./m.test(content), 'Missing openapi 3.x version');
  assert.ok(/^info:/m.test(content), 'Missing info section');
  assert.ok(/^paths:/m.test(content), 'Missing paths section');
  assert.ok(/\/auth\/authenticate/.test(content), 'Missing auth endpoint');
  assert.ok(/\/sessions/.test(content), 'Missing sessions endpoint');
  assert.ok(/\/authz\/evaluate/.test(content), 'Missing authorisation endpoint');
});

test('no frontend implementation phases in backend roadmap', () => {
  const content = readRepoFile('BLACKLINE_200_PHASE_BACKEND_ROADMAP.md');
  const frontendTerms = ['react', 'wordpress', 'ui component', 'public website', 'website design'];
  const titleRegex = /^#{3,4}\s+Phase\s+\d{3}\s*:\s*(.+)$/gm;
  let found = 0;
  let m;
  while ((m = titleRegex.exec(content)) !== null) {
    const title = m[1].toLowerCase();
    for (const term of frontendTerms) {
      if (title.includes(term)) found += 1;
    }
  }
  assert.strictEqual(found, 0, `Found ${found} frontend-related phase title(s)`);
});

test('no plaintext secrets in Phase 004 deliverables', () => {
  const secretRegex = /(api[_-]?key|password|secret|token)\s*[:=]\s*["']?[A-Za-z0-9+/=]{20,}["']?/gi;
  let found = 0;
  for (const d of DELIVERABLES) {
    const content = readRepoFile(d);
    if (content) {
      const matches = content.match(secretRegex);
      if (matches) found += matches.length;
    }
  }
  const schemaContent = readRepoFile('schemas/identity-data-model.sql');
  if (schemaContent) {
    const matches = schemaContent.match(secretRegex);
    if (matches) found += matches.length;
  }
  assert.strictEqual(found, 0, `Found ${found} potential secret pattern(s)`);
});

test('Phase 001 governance validation still passes (200 phases intact)', () => {
  const script = path.join(REPO_ROOT, 'scripts', 'validate-governance.js');
  let output;
  try {
    output = execSync(`node "${script}"`, { encoding: 'utf8', maxBuffer: 10 * 1024 * 1024 });
  } catch (e) {
    output = e.stdout || e.stderr || String(e);
    throw new Error(`Validation script exited non-zero:\n${output}`);
  }
  assert.ok(/Results: 0 error\(s\)/i.test(output), `Expected zero errors. Output:\n${output}`);
});

test('Phase 004 validation script exits 0', () => {
  const script = path.join(REPO_ROOT, 'scripts', 'validate-phase-004.js');
  let output;
  try {
    output = execSync(`node "${script}"`, { encoding: 'utf8', maxBuffer: 10 * 1024 * 1024 });
  } catch (e) {
    output = e.stdout || e.stderr || String(e);
    throw new Error(`Validation script exited non-zero:\n${output}`);
  }
  assert.ok(/Results: 0 error\(s\)/i.test(output), `Expected zero errors. Output:\n${output}`);
});

console.log(`\n=== Test Results: ${passCount} passed, ${failCount} failed ===`);
if (failCount > 0) process.exit(1);
