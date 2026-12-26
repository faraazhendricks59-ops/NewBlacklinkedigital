#!/usr/bin/env node
'use strict';

/**
 * Tests for Blackline Digital Phase 008 validation logic.
 * Plain JavaScript (no external test framework) to avoid unnecessary dependencies.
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
  'BLACKLINE_SECRET_ARCHITECTURE.md',
  'BLACKLINE_SECRET_CLASSIFICATION.md',
  'BLACKLINE_SECRET_REGISTRY_SCHEMA.md',
  'BLACKLINE_CREDENTIAL_REGISTRY_SCHEMA.md',
  'BLACKLINE_SECRET_STORAGE_ABSTRACTION.md',
  'BLACKLINE_SECRET_RETRIEVAL_AUTHORISATION.md',
  'BLACKLINE_AGENT_CREDENTIAL_ISOLATION.md',
  'BLACKLINE_WORKLOAD_IDENTITY.md',
  'BLACKLINE_CLOUDFLARE_SECRET_ADAPTER.md',
  'BLACKLINE_VERCEL_SECRET_ADAPTER.md',
  'BLACKLINE_DATABASE_CREDENTIAL_STANDARD.md',
  'BLACKLINE_AI_PROVIDER_CREDENTIAL.md',
  'BLACKLINE_FINANCIAL_CREDENTIAL.md',
  'BLACKLINE_CONFIG_MANAGEMENT.md',
  'BLACKLINE_CONFIG_VALIDATION.md',
  'BLACKLINE_ENVIRONMENT_ISOLATION.md',
  'BLACKLINE_ROTATION_LIFECYCLE.md',
  'BLACKLINE_EMERGENCY_REVOCATION.md',
  'BLACKLINE_SECRET_EXPOSURE_PREVENTION.md',
  'BLACKLINE_CREDENTIAL_AUDIT_CATALOGUE.md',
  'BLACKLINE_RECOVERY_AVAILABILITY.md',
  'BLACKLINE_PROVIDER_COST_REGISTER.md',
  'BLACKLINE_PHASE_008_IMPLEMENTATION_REPORT.md',
  'PHASE_008_COMPLETION_REPORT.md',
];

test('all 24 Phase 008 deliverables exist', () => {
  for (const d of DELIVERABLES) {
    assert.ok(fs.existsSync(path.join(REPO_ROOT, d)), `Missing deliverable: ${d}`);
  }
  assert.strictEqual(DELIVERABLES.length, 24);
});

test('secret registry JSON schema is valid JSON', () => {
  const content = readRepoFile('schemas/secret_registry_schema.json');
  const parsed = JSON.parse(content);
  assert.ok(parsed['$schema'], 'Missing $schema');
  assert.ok(Array.isArray(parsed.required) && parsed.required.length > 0, 'Missing required fields');
  assert.ok(parsed.required.includes('secret_id'), 'secret_id should be required');
  assert.ok(parsed.required.includes('secret_name'), 'secret_name should be required');
  assert.ok(parsed.required.includes('secret_category'), 'secret_category should be required');
  assert.ok(parsed.required.includes('classification'), 'classification should be required');
});

test('credential registry JSON schema is valid JSON', () => {
  const content = readRepoFile('schemas/credential_registry_schema.json');
  const parsed = JSON.parse(content);
  assert.ok(parsed['$schema'], 'Missing $schema');
  assert.ok(Array.isArray(parsed.required) && parsed.required.length > 0, 'Missing required fields');
  assert.ok(parsed.required.includes('credential_id'), 'credential_id should be required');
  assert.ok(parsed.required.includes('credential_type'), 'credential_type should be required');
  assert.ok(parsed.required.includes('principal_identity'), 'principal_identity should be required');
});

test('secret retrieval schema is valid JSON', () => {
  const content = readRepoFile('schemas/secret_retrieval_schema.json');
  const parsed = JSON.parse(content);
  assert.ok(parsed['$schema'], 'Missing $schema');
  assert.ok(Array.isArray(parsed.required) && parsed.required.length > 0, 'Missing required fields');
  assert.ok(parsed.required.includes('requesting_principal'), 'requesting_principal should be required');
  assert.ok(parsed.required.includes('principal_type'), 'principal_type should be required');
});

test('no plaintext secrets in Phase 008 deliverables', () => {
  const secretRegex = /(api[_-]?key|password|secret|token)\s*[:=]\s*["']?[A-Za-z0-9+/=]{20,}["']?/gi;
  let found = 0;
  const schemaFiles = [
    'schemas/secret_registry_schema.json',
    'schemas/credential_registry_schema.json',
    'schemas/secret_retrieval_schema.json',
  ];
  for (const sf of schemaFiles) {
    const content = readRepoFile(sf);
    if (content) {
      const matches = content.match(secretRegex);
      if (matches) found += matches.length;
    }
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

test('Phase 008 validation script exits 0', () => {
  const script = path.join(REPO_ROOT, 'scripts', 'validate-phase-008.js');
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
