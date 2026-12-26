#!/usr/bin/env node
'use strict';

/**
 * Tests for Blackline Digital Phase 007 validation logic.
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
  'BLACKLINE_VERCEL_INFRASTRUCTURE_ARCHITECTURE.md',
  'BLACKLINE_VERCEL_HOSTING_TOPOLOGY.md',
  'BLACKLINE_VERCEL_PROJECT_ORGANISATION.md',
  'BLACKLINE_VERCEL_ENVIRONMENT_ARCHITECTURE.md',
  'BLACKLINE_VERCEL_BUILD_ARCHITECTURE.md',
  'BLACKLINE_VERCEL_DEPLOYMENT_LIFECYCLE.md',
  'BLACKLINE_VERCEL_RELEASE_GOVERNANCE.md',
  'BLACKLINE_VERCEL_GIT_SOURCE_INTEGRATION.md',
  'BLACKLINE_VERCEL_CLOUDFLARE_INTEGRATION.md',
  'BLACKLINE_VERCEL_RUNTIME_ARCHITECTURE.md',
  'BLACKLINE_VERCEL_DATABASE_CONNECTION.md',
  'BLACKLINE_VERCEL_ENV_CONFIG_STANDARD.md',
  'BLACKLINE_VERCEL_PREVIEW_SECURITY.md',
  'BLACKLINE_VERCEL_PROVIDER_ACCESS_GOVERNANCE.md',
  'BLACKLINE_VERCEL_DEPLOYMENT_THREAT_MODEL.md',
  'BLACKLINE_VERCEL_RELEASE_HEALTH_ROLLBACK.md',
  'BLACKLINE_VERCEL_DEPLOYMENT_EVENT_CATALOGUE.md',
  'BLACKLINE_VERCEL_COST_CAPACITY_REGISTER.md',
  'BLACKLINE_VERCEL_IAC.md',
  'BLACKLINE_VERCEL_CONTROL_PLANE_INTEGRATION.md',
  'BLACKLINE_VERCEL_DEPLOYMENT_METADATA.md',
  'BLACKLINE_VERCEL_ADR.md',
  'BLACKLINE_VERCEL_DEPLOYMENT_SECURITY.md',
  'PHASE_007_COMPLETION_REPORT.md',
];

test('all 23 Phase 007 deliverables exist', () => {
  for (const d of DELIVERABLES) {
    assert.ok(fs.existsSync(path.join(REPO_ROOT, d)), `Missing deliverable: ${d}`);
  }
  assert.strictEqual(DELIVERABLES.length, 23);
});

test('cloudflare resource JSON schema is valid JSON', () => {
  const content = readRepoFile('schemas/cloudflare-resource.schema.json');
  const parsed = JSON.parse(content);
  assert.ok(parsed['$schema'], 'Missing $schema');
  assert.ok(Array.isArray(parsed.required) && parsed.required.length > 0, 'Missing required fields');
  assert.ok(parsed.required.includes('resource_id'), 'resource_id should be required');
});

test('worker manifest JSON schema is valid JSON', () => {
  const content = readRepoFile('schemas/worker-manifest.schema.json');
  const parsed = JSON.parse(content);
  assert.ok(parsed['$schema'], 'Missing $schema');
  assert.ok(Array.isArray(parsed.required) && parsed.required.length > 0, 'Missing required fields');
  assert.ok(parsed.required.includes('service_id'), 'service_id should be required');
  assert.ok(parsed.required.includes('service_identity'), 'service_identity should be required');
});

test('queue message JSON schema is valid JSON', () => {
  const content = readRepoFile('schemas/queue-message.schema.json');
  const parsed = JSON.parse(content);
  assert.ok(parsed['$schema'], 'Missing $schema');
  assert.ok(Array.isArray(parsed.required) && parsed.required.length > 0, 'Missing required fields');
  assert.ok(parsed.required.includes('message_id'), 'message_id should be required');
  assert.ok(parsed.required.includes('message_type'), 'message_type should be required');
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

test('no plaintext secrets in Phase 007 deliverables', () => {
  const secretRegex = /(api[_-]?key|password|secret|token)\s*[:=]\s*["']?[A-Za-z0-9+/=]{20,}["']?/gi;
  let found = 0;
  for (const d of DELIVERABLES) {
    const content = readRepoFile(d);
    if (content) {
      const matches = content.match(secretRegex);
      if (matches) found += matches.length;
    }
  }
  const schemaFiles = [
    'schemas/cloudflare-resource.schema.json',
    'schemas/worker-manifest.schema.json',
    'schemas/queue-message.schema.json',
    'schemas/security-data-model.sql',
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

test('Phase 007 validation script exits 0', () => {
  const script = path.join(REPO_ROOT, 'scripts', 'validate-phase-007.js');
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
