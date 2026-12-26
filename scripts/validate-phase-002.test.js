#!/usr/bin/env node
'use strict';

/**
 * Tests for Blackline Digital Phase 002 validation logic.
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
  'CORE_PLATFORM_ARCHITECTURE.md',
  'CONTROL_PLANE_ARCHITECTURE.md',
  'PLATFORM_SERVICE_REGISTRY_SPECIFICATION.md',
  'SERVICE_DISCOVERY_SPECIFICATION.md',
  'SERVICE_IDENTITY_AND_TRUST_ARCHITECTURE.md',
  'PLATFORM_CONFIGURATION_ARCHITECTURE.md',
  'FEATURE_AND_CAPABILITY_CONTROL_SPECIFICATION.md',
  'PLATFORM_EVENT_ARCHITECTURE.md',
  'WORKFLOW_COORDINATION_ARCHITECTURE.md',
  'PLATFORM_ENVIRONMENT_ARCHITECTURE.md',
  'PLATFORM_HEALTH_AND_STATUS_SPECIFICATION.md',
  'EMERGENCY_CONTROL_ARCHITECTURE.md',
  'PROVIDER_ABSTRACTION_ARCHITECTURE.md',
  'CORE_PLATFORM_DATA_MODEL.md',
  'CORE_PLATFORM_API_CONTRACTS.md',
  'CONTROL_PLANE_FAILURE_AND_RECOVERY_MODEL.md',
  'CORE_PLATFORM_THREAT_MODEL.md',
  'DIVISION_02_DEPENDENCY_MAP.md',
  'CORE_PLATFORM_IMPLEMENTATION_STANDARD.md',
  'PHASE_002_COMPLETION_REPORT.md',
];

test('all 20 Phase 002 deliverables exist', () => {
  for (const d of DELIVERABLES) {
    assert.ok(fs.existsSync(path.join(REPO_ROOT, d)), `Missing deliverable: ${d}`);
  }
  assert.strictEqual(DELIVERABLES.length, 20);
});

test('service registry JSON Schema is valid JSON with required fields', () => {
  const content = readRepoFile('schemas/service-registry.schema.json');
  const parsed = JSON.parse(content);
  assert.ok(parsed['$schema'], 'Missing $schema');
  assert.ok(Array.isArray(parsed.required) && parsed.required.length > 0, 'Missing required fields');
  assert.ok(parsed.required.includes('serviceId'), 'serviceId should be required');
  assert.ok(parsed.required.includes('serviceIdentity'), 'serviceIdentity should be required');
});

test('OpenAPI contract is valid YAML with openapi 3.x, info, paths', () => {
  const content = readRepoFile('apis/core-platform.openapi.yaml');
  assert.ok(/^openapi:\s*3\./m.test(content), 'Missing openapi 3.x version');
  assert.ok(/^info:/m.test(content), 'Missing info section');
  assert.ok(/^paths:/m.test(content), 'Missing paths section');
  assert.ok(/\/services:/m.test(content), 'Missing /services path');
  assert.ok(/\/discovery:/m.test(content), 'Missing /discovery path');
  assert.ok(/\/emergency:/m.test(content), 'Missing /emergency path');
});

test('SQL DDL defines core platform tables', () => {
  const content = readRepoFile('schemas/core-platform.sql');
  const createCount = (content.match(/CREATE TABLE IF NOT EXISTS/g) || []).length;
  assert.ok(createCount >= 10, `Expected >= 10 tables, found ${createCount}`);
  assert.ok(/CREATE TABLE IF NOT EXISTS platform_services/.test(content), 'Missing platform_services');
  assert.ok(/CREATE TABLE IF NOT EXISTS service_capabilities/.test(content), 'Missing service_capabilities');
  assert.ok(/CREATE TABLE IF NOT EXISTS platform_configurations/.test(content), 'Missing platform_configurations');
  assert.ok(/CREATE TABLE IF NOT EXISTS emergency_control_records/.test(content), 'Missing emergency_control_records');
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

test('no plaintext secrets in Phase 002 deliverables', () => {
  const secretRegex = /(api[_-]?key|password|secret|token)\s*[:=]\s*["']?[A-Za-z0-9+/=]{20,}["']?/gi;
  let found = 0;
  for (const d of DELIVERABLES) {
    const content = readRepoFile(d);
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

test('Phase 002 validation script exits 0', () => {
  const script = path.join(REPO_ROOT, 'scripts', 'validate-phase-002.js');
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
