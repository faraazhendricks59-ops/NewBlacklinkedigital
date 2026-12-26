#!/usr/bin/env node
'use strict';

/**
 * Tests for Blackline Digital Phase 006 validation logic.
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
  'BLACKLINE_CLOUDFLARE_INFRASTRUCTURE_ARCHITECTURE.md',
  'BLACKLINE_INFRASTRUCTURE_TOPOLOGY.md',
  'BLACKLINE_CLOUDFLARE_RESOURCE_INVENTORY.md',
  'BLACKLINE_ENVIRONMENT_ARCHITECTURE.md',
  'BLACKLINE_NAMING_CONVENTIONS.md',
  'BLACKLINE_WORKERS_ARCHITECTURE.md',
  'BLACKLINE_WORKER_SERVICE_CONTRACTS.md',
  'BLACKLINE_QUEUES_ARCHITECTURE.md',
  'BLACKLINE_WORKFLOWS_ARCHITECTURE.md',
  'BLACKLINE_DURABLE_COORDINATION.md',
  'BLACKLINE_OBJECT_STORAGE.md',
  'BLACKLINE_CONTAINERS_EXECUTION.md',
  'BLACKLINE_NETWORK_SECURITY.md',
  'BLACKLINE_DNS_DOMAIN_ARCHITECTURE.md',
  'BLACKLINE_VERCEL_INTEGRATION.md',
  'BLACKLINE_CACHING_ARCHITECTURE.md',
  'BLACKLINE_INFRASTRUCTURE_OBSERVABILITY.md',
  'BLACKLINE_COST_CAPACITY_REGISTER.md',
  'BLACKLINE_INFRASTRUCTURE_IAC.md',
  'BLACKLINE_PROVIDER_ACCESS_SECURITY.md',
  'BLACKLINE_DISASTER_RECOVERY.md',
  'BLACKLINE_PROVIDER_ABSTRACTIONS.md',
  'PHASE_006_COMPLETION_REPORT.md',
];

test('all 23 Phase 006 deliverables exist', () => {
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
  assert.ok(parsed.required.includes('resource_type'), 'resource_type should be required');
  assert.ok(parsed.required.includes('owning_division'), 'owning_division should be required');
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

test('no plaintext secrets in Phase 006 deliverables', () => {
  const secretRegex = /(api[_-]?key|password|secret|token)\s*[:=]\s*["']?[A-Za-z0-9+/=]{20,}["']?/gi;
  let found = 0;
  for (const d of DELIVERABLES) {
    const content = readRepoFile(d);
    if (content) {
      const matches = content.match(secretRegex);
      if (matches) found += matches.length;
    }
  }
  const schemaDir = path.join(REPO_ROOT, 'schemas');
  if (fs.existsSync(schemaDir)) {
    const schemaFiles = fs.readdirSync(schemaDir);
    for (const sf of schemaFiles) {
      const sfPath = path.join(schemaDir, sf);
      if (fs.statSync(sfPath).isFile()) {
        const content = fs.readFileSync(sfPath, 'utf8');
        if (content) {
          const matches = content.match(secretRegex);
          if (matches) found += matches.length;
        }
      }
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

test('Phase 006 validation script exits 0', () => {
  const script = path.join(REPO_ROOT, 'scripts', 'validate-phase-006.js');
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
