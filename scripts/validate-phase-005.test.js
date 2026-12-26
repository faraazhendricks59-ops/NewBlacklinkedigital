#!/usr/bin/env node
'use strict';

/**
 * Tests for Blackline Digital Phase 005 validation logic.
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
  'BLACKLINE_SECURITY_ARCHITECTURE.md',
  'BLACKLINE_SECURITY_PRINCIPLES_AND_POLICY_HIERARCHY.md',
  'BLACKLINE_TRUST_BOUNDARY_SPECIFICATION.md',
  'BLACKLINE_THREAT_MODELLING_METHODOLOGY.md',
  'BLACKLINE_INITIAL_THREAT_REGISTER.md',
  'BLACKLINE_CENTRAL_SECURITY_POLICY_SPECIFICATION.md',
  'BLACKLINE_APPLICATION_SECURITY_STANDARD.md',
  'BLACKLINE_API_SECURITY_STANDARD.md',
  'BLACKLINE_DATA_CLASSIFICATION_AND_PRIVACY_POLICY.md',
  'BLACKLINE_PRIVACY_BY_DESIGN_SPECIFICATION.md',
  'BLACKLINE_CRYPTOGRAPHIC_STANDARDS.md',
  'BLACKLINE_NETWORK_AND_EDGE_SECURITY_REQUIREMENTS.md',
  'BLACKLINE_AI_AGENT_SECURITY_SPECIFICATION.md',
  'BLACKLINE_TOOL_INVOCATION_SECURITY_CONTRACT.md',
  'BLACKLINE_SECURE_FILE_HANDLING_STANDARD.md',
  'BLACKLINE_ABUSE_PREVENTION_POLICY.md',
  'BLACKLINE_SECURITY_AUDIT_EVENT_CATALOGUE.md',
  'BLACKLINE_VULNERABILITY_MANAGEMENT_STANDARD.md',
  'BLACKLINE_INCIDENT_RESPONSE_SECURITY_INTERFACES.md',
  'BLACKLINE_SECURITY_OWNERSHIP_MATRIX.md',
  'BLACKLINE_SECURITY_REQUIREMENTS_TRACEABILITY.md',
  'BLACKLINE_SECURITY_TESTING_STRATEGY.md',
  'BLACKLINE_SECURITY_ADR.md',
  'PHASE_005_IMPLEMENTATION_REPORT.md',
];

test('all 24 Phase 005 deliverables exist', () => {
  for (const d of DELIVERABLES) {
    assert.ok(fs.existsSync(path.join(REPO_ROOT, d)), `Missing deliverable: ${d}`);
  }
  assert.strictEqual(DELIVERABLES.length, 24);
});

test('security JSON schemas are valid JSON', () => {
  const schemas = [
    'schemas/security-policy.schema.json',
    'schemas/threat-register.schema.json',
    'schemas/security-event.schema.json',
    'schemas/risk-scoring.model.json',
  ];
  for (const s of schemas) {
    const content = readRepoFile(s);
    assert.doesNotThrow(() => JSON.parse(content), `${s} is not valid JSON`);
  }
});

test('security SQL DDL defines security tables', () => {
  const content = readRepoFile('schemas/security-data-model.sql');
  const createCount = (content.match(/CREATE TABLE IF NOT EXISTS/g) || []).length;
  assert.ok(createCount >= 4, `Expected >= 4 tables, found ${createCount}`);
  assert.ok(/CREATE TABLE IF NOT EXISTS security_policy_decisions/.test(content), 'Missing security_policy_decisions');
  assert.ok(/CREATE TABLE IF NOT EXISTS threat_register/.test(content), 'Missing threat_register');
  assert.ok(/CREATE TABLE IF NOT EXISTS security_audit_events/.test(content), 'Missing security_audit_events');
  assert.ok(/CREATE TABLE IF NOT EXISTS security_exceptions/.test(content), 'Missing security_exceptions');
});

test('security migration marked as design-only', () => {
  const content = readRepoFile('schemas/migrations/0003_security_schema.sql');
  assert.ok(/NOT executed/.test(content) || /design only/i.test(content), 'Migration not marked as design-only');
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

test('no plaintext secrets in Phase 005 deliverables', () => {
  const secretRegex = /(api[_-]?key|password|secret|token)\s*[:=]\s*["']?[A-Za-z0-9+/=]{20,}["']?/gi;
  let found = 0;
  for (const d of DELIVERABLES) {
    const content = readRepoFile(d);
    if (content) {
      const matches = content.match(secretRegex);
      if (matches) found += matches.length;
    }
  }
  const schemaContent = readRepoFile('schemas/security-data-model.sql');
  if (schemaContent) {
    const matches = schemaContent.match(secretRegex);
    if (matches) found += matches.length;
  }
  assert.strictEqual(found, 0, `Found ${found} potential secret pattern(s)`);
});

test('threat register has threats defined', () => {
  const content = readRepoFile('BLACKLINE_INITIAL_THREAT_REGISTER.md');
  const threatIds = content.match(/SEC-THREAT-\d{4}/g) || [];
  const unique = new Set(threatIds);
  assert.ok(unique.size > 0, 'No threat IDs found in register');
});

test('security requirements traceability matrix defined', () => {
  const content = readRepoFile('BLACKLINE_SECURITY_REQUIREMENTS_TRACEABILITY.md');
  assert.ok(/SEC-REQ-\{DOMAIN\}-\{NNNN\}/.test(content), 'Missing requirement identifier scheme');
  assert.ok(/Requirement ID/.test(content), 'Missing requirement ID field');
  assert.ok(/Verification method/.test(content), 'Missing verification method field');
});

test('Phase 005 validation script exits 0', () => {
  const script = path.join(REPO_ROOT, 'scripts', 'validate-phase-005.js');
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
