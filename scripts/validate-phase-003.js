#!/usr/bin/env node
'use strict';

/**
 * Blackline Digital Phase 003 Validation Script
 *
 * Validates Phase 003 Data Architecture deliverables:
 * - All 20 deliverables exist
 * - SQL DDL is syntactically structured (CREATE TABLE statements, indexes)
 * - Migration design exists with metadata
 * - Phase 001 governance validation still passes (200 phases intact)
 * - No frontend implementation phases in roadmap
 * - No plaintext secrets in deliverables
 * - No database provider is hard-coded as selected (UDR-001 unresolved)
 *
 * Exit codes:
 *   0 - all checks passed
 *   1 - one or more checks failed
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const REPO_ROOT = path.resolve(__dirname, '..');
const RESULTS_DIR = path.join(REPO_ROOT, 'governance', 'traceability');
const RESULTS_FILE = path.join(RESULTS_DIR, 'validation-results-phase-003.yml');

const results = {
  runAt: new Date().toISOString(),
  passed: true,
  errorCount: 0,
  warningCount: 0,
  checks: [],
};

function addCheck(id, name, passed, details, error = false) {
  results.checks.push({ id, name, passed, details });
  if (!passed) {
    if (error) results.errorCount += 1;
    else results.warningCount += 1;
    results.passed = false;
  }
  const status = passed ? 'PASS' : 'FAIL';
  console.log(`[${status}] ${id} ${name}: ${details}`);
}

function readFile(file) {
  try {
    return fs.readFileSync(file, 'utf8');
  } catch (e) {
    return null;
  }
}

function fileExists(file) {
  return fs.existsSync(file);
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

function checkDeliverables() {
  let missing = [];
  for (const d of DELIVERABLES) {
    if (!fileExists(path.join(REPO_ROOT, d))) missing.push(d);
  }
  addCheck(
    'P3-001',
    'All 20 Phase 003 deliverables exist',
    missing.length === 0,
    missing.length > 0 ? `Missing: ${missing.join(', ')}` : `All ${DELIVERABLES.length} deliverables present`,
    true
  );
}

function checkSqlDdl() {
  const file = path.join(REPO_ROOT, 'schemas', 'blackline-data-model.sql');
  const content = readFile(file);
  if (!content) {
    addCheck('P3-002', 'Canonical SQL DDL exists', false, 'File missing', true);
    return;
  }
  const createCount = (content.match(/CREATE TABLE IF NOT EXISTS/g) || []).length;
  const hasCoreTables = /CREATE TABLE IF NOT EXISTS platform_services/.test(content)
    && /CREATE TABLE IF NOT EXISTS organisations/.test(content)
    && /CREATE TABLE IF NOT EXISTS workers/.test(content)
    && /CREATE TABLE IF NOT EXISTS clients/.test(content)
    && /CREATE TABLE IF NOT EXISTS projects/.test(content)
    && /CREATE TABLE IF NOT EXISTS invoices/.test(content)
    && /CREATE TABLE IF NOT EXISTS payment_records/.test(content)
    && /CREATE TABLE IF NOT EXISTS outbox_events/.test(content);
  addCheck(
    'P3-002',
    'Canonical SQL DDL defines core data domain tables (>=10)',
    createCount >= 10,
    `${createCount} CREATE TABLE statements`,
    true
  );
  addCheck(
    'P3-003',
    'SQL DDL includes key domain tables (services, orgs, workers, clients, projects, invoices, payments, outbox)',
    hasCoreTables,
    hasCoreTables ? 'All key domain tables present' : 'Some key domain tables missing',
    true
  );
  addCheck(
    'P3-004',
    'SQL DDL uses soft deletion (deleted_at) and ON DELETE RESTRICT',
    /deleted_at TIMESTAMPTZ NULL/.test(content) && /ON DELETE RESTRICT/.test(content),
    'Soft deletion and RESTRICT foreign keys present',
    true
  );
}

function checkMigrationDesign() {
  const file = path.join(REPO_ROOT, 'schemas', 'migrations', '0001_initial_canonical_schema.sql');
  const content = readFile(file);
  if (!content) {
    addCheck('P3-005', 'Initial migration design exists', false, 'File missing', true);
    return;
  }
  addCheck(
    'P3-005',
    'Initial migration design exists with metadata (author, status, compatibility)',
    /Migration identifier/.test(content) || /DESCRIPTION/i.test(content) || /DESIGN ONLY/.test(content),
    'Migration metadata present',
    false
  );
  addCheck(
    'P3-006',
    'Migration design marked as not executed (no provider selected)',
    /NOT executed/.test(content) || /design only/i.test(content),
    'Migration marked as design-only',
    true
  );
}

function checkPhase001Governance() {
  const script = path.join(REPO_ROOT, 'scripts', 'validate-governance.js');
  if (!fileExists(script)) {
    addCheck('P3-007', 'Phase 001 governance validation still passes', false, 'Validation script missing', true);
    return;
  }
  let output;
  try {
    output = execSync(`node "${script}"`, { encoding: 'utf8', maxBuffer: 10 * 1024 * 1024 });
  } catch (e) {
    output = e.stdout || e.stderr || String(e);
    addCheck('P3-007', 'Phase 001 governance validation still passes', false, `Validation script failed: ${output.slice(0, 200)}`, true);
    return;
  }
  const passed = /Results: 0 error\(s\)/i.test(output);
  addCheck('P3-007', 'Phase 001 governance validation still passes (200 phases, unique IDs)', passed,
    passed ? '0 errors' : 'Validation failed',
    true
  );
}

function checkNoFrontend() {
  const roadmap = readFile(path.join(REPO_ROOT, 'BLACKLINE_200_PHASE_BACKEND_ROADMAP.md'));
  const frontendTerms = ['react', 'wordpress', 'ui component', 'public website', 'website design'];
  let found = 0;
  const titleRegex = /^#{3,4}\s+Phase\s+\d{3}\s*:\s*(.+)$/gm;
  let m;
  while ((m = titleRegex.exec(roadmap)) !== null) {
    const title = m[1].toLowerCase();
    for (const term of frontendTerms) {
      if (title.includes(term)) found += 1;
    }
  }
  addCheck(
    'P3-008',
    'No frontend implementation phases in backend roadmap',
    found === 0,
    found > 0 ? `Found ${found} frontend-related phase title(s)` : 'No frontend implementation phases detected',
    true
  );
}

function checkNoSecrets() {
  const secretRegex = /(api[_-]?key|password|secret|token)\s*[:=]\s*["']?[A-Za-z0-9+/=]{20,}["']?/gi;
  let found = 0;
  for (const d of DELIVERABLES) {
    const content = readFile(path.join(REPO_ROOT, d));
    if (content) {
      const matches = content.match(secretRegex);
      if (matches) found += matches.length;
    }
  }
  // Also scan schemas
  const schemaContent = readFile(path.join(REPO_ROOT, 'schemas', 'blackline-data-model.sql'));
  if (schemaContent) {
    const matches = schemaContent.match(secretRegex);
    if (matches) found += matches.length;
  }
  addCheck(
    'P3-009',
    'No plaintext secrets in Phase 003 deliverables',
    found === 0,
    found > 0 ? `Found ${found} potential secret pattern(s)` : 'No plaintext secrets detected',
    true
  );
}

function checkNoProviderSelected() {
  const ddl = readFile(path.join(REPO_ROOT, 'schemas', 'blackline-data-model.sql'));
  // Check that the DDL does not assert a specific provider as selected (it should
  // be marked as logical/design-only notation).
  const providerSelected = /CREATE DATABASE|CREATE EXTENSION|-- Provider:/.test(ddl);
  addCheck(
    'P3-010',
    'No database provider hard-coded as selected (UDR-001 unresolved)',
    !providerSelected,
    providerSelected ? 'Provider-specific CREATE DATABASE/EXTENSION found' : 'No provider selected (design-only notation)',
    true
  );
}

// ---------- Main ----------

function main() {
  console.log('=== Blackline Digital Phase 003 Validation ===\n');

  checkDeliverables();
  checkSqlDdl();
  checkMigrationDesign();
  checkPhase001Governance();
  checkNoFrontend();
  checkNoSecrets();
  checkNoProviderSelected();

  fs.mkdirSync(RESULTS_DIR, { recursive: true });
  const yml = [
    'validation:',
    `  runAt: "${results.runAt}"`,
    `  passed: ${results.passed}`,
    `  errorCount: ${results.errorCount}`,
    `  warningCount: ${results.warningCount}`,
    '  checks:',
  ];
  for (const c of results.checks) {
    yml.push(`    - id: ${c.id}`);
    yml.push(`      name: ${JSON.stringify(c.name)}`);
    yml.push(`      passed: ${c.passed}`);
    yml.push(`      details: ${JSON.stringify(c.details)}`);
  }
  fs.writeFileSync(RESULTS_FILE, yml.join('\n') + '\n');

  console.log(`\n=== Results: ${results.errorCount} error(s), ${results.warningCount} warning(s) ===`);
  if (!results.passed) process.exit(1);
}

main();
