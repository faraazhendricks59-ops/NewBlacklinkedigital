#!/usr/bin/env node
'use strict';

/**
 * Tests for Blackline Digital Phase 003 validation logic.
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
  'BLACKLINE_DATABASE_ARCHITECTURE.md',
  'BLACKLINE_CANONICAL_DATA_MODEL.md',
  'BLACKLINE_DATA_DOMAIN_OWNERSHIP.md',
  'BLACKLINE_ENTITY_RELATIONSHIP_CATALOGUE.md',
  'BLACKLINE_ORGANISATION_AND_CLIENT_DATA_ISOLATION.md',
  'BLACKLINE_IDENTIFIER_STANDARD.md',
  'BLACKLINE_DATABASE_SCHEMA_STANDARDS.md',
  'BLACKLINE_TRANSACTION_AND_CONSISTENCY_MODEL.md',
  'BLACKLINE_EVENT_OUTBOX_DATA_MODEL.md',
  'BLACKLINE_DATABASE_MIGRATION_STANDARD.md',
  'BLACKLINE_DATA_VERSIONING_AND_HISTORY.md',
  'BLACKLINE_DATA_CLASSIFICATION_AND_PROTECTION.md',
  'BLACKLINE_DATA_RETENTION_AND_DELETION.md',
  'BLACKLINE_DATABASE_BACKUP_AND_RECOVERY_ARCHITECTURE.md',
  'BLACKLINE_DATABASE_ACCESS_LAYER_ARCHITECTURE.md',
  'BLACKLINE_DATABASE_CONNECTION_AND_PERFORMANCE_STANDARD.md',
  'BLACKLINE_ANALYTICS_AND_INTELLIGENCE_DATA_ARCHITECTURE.md',
  'BLACKLINE_DATA_GOVERNANCE_AND_LINEAGE.md',
  'BLACKLINE_DATABASE_THREAT_MODEL.md',
  'PHASE_003_COMPLETION_REPORT.md',
];

test('all 20 Phase 003 deliverables exist', () => {
  for (const d of DELIVERABLES) {
    assert.ok(fs.existsSync(path.join(REPO_ROOT, d)), `Missing deliverable: ${d}`);
  }
  assert.strictEqual(DELIVERABLES.length, 20);
});

test('canonical SQL DDL defines core data domain tables', () => {
  const content = readRepoFile('schemas/blackline-data-model.sql');
  const createCount = (content.match(/CREATE TABLE IF NOT EXISTS/g) || []).length;
  assert.ok(createCount >= 10, `Expected >= 10 tables, found ${createCount}`);
  assert.ok(/CREATE TABLE IF NOT EXISTS platform_services/.test(content), 'Missing platform_services');
  assert.ok(/CREATE TABLE IF NOT EXISTS organisations/.test(content), 'Missing organisations');
  assert.ok(/CREATE TABLE IF NOT EXISTS workers/.test(content), 'Missing workers');
  assert.ok(/CREATE TABLE IF NOT EXISTS clients/.test(content), 'Missing clients');
  assert.ok(/CREATE TABLE IF NOT EXISTS projects/.test(content), 'Missing projects');
  assert.ok(/CREATE TABLE IF NOT EXISTS invoices/.test(content), 'Missing invoices');
  assert.ok(/CREATE TABLE IF NOT EXISTS payment_records/.test(content), 'Missing payment_records');
  assert.ok(/CREATE TABLE IF NOT EXISTS outbox_events/.test(content), 'Missing outbox_events');
});

test('SQL DDL uses soft deletion and RESTRICT foreign keys', () => {
  const content = readRepoFile('schemas/blackline-data-model.sql');
  assert.ok(/deleted_at TIMESTAMPTZ NULL/.test(content), 'Missing soft deletion column');
  assert.ok(/ON DELETE RESTRICT/.test(content), 'Missing RESTRICT foreign keys');
});

test('migration design marked as design-only (not executed)', () => {
  const content = readRepoFile('schemas/migrations/0001_initial_canonical_schema.sql');
  assert.ok(/NOT executed/.test(content) || /design only/i.test(content), 'Migration not marked as design-only');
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

test('no plaintext secrets in Phase 003 deliverables', () => {
  const secretRegex = /(api[_-]?key|password|secret|token)\s*[:=]\s*["']?[A-Za-z0-9+/=]{20,}["']?/gi;
  let found = 0;
  for (const d of DELIVERABLES) {
    const content = readRepoFile(d);
    if (content) {
      const matches = content.match(secretRegex);
      if (matches) found += matches.length;
    }
  }
  const schemaContent = readRepoFile('schemas/blackline-data-model.sql');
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

test('Phase 003 validation script exits 0', () => {
  const script = path.join(REPO_ROOT, 'scripts', 'validate-phase-003.js');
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
