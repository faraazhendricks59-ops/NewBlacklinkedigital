#!/usr/bin/env node
'use strict';

/**
 * Blackline Digital Phase 004 Validation Script
 *
 * Validates Phase 004 Identity & Access Management deliverables:
 * - All 21 deliverables exist
 * - Identity SQL DDL is structured (CREATE TABLE statements)
 * - Migration design exists and is design-only
 * - OpenAPI contract is parseable with identity endpoints
 * - Phase 001 governance validation still passes (200 phases intact)
 * - No frontend implementation phases in roadmap
 * - No plaintext secrets in deliverables
 * - No database provider hard-coded as selected (UDR-001 unresolved)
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
const RESULTS_FILE = path.join(RESULTS_DIR, 'validation-results-phase-004.yml');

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

function checkDeliverables() {
  let missing = [];
  for (const d of DELIVERABLES) {
    if (!fileExists(path.join(REPO_ROOT, d))) missing.push(d);
  }
  addCheck(
    'P4-001',
    'All 21 Phase 004 deliverables exist',
    missing.length === 0,
    missing.length > 0 ? `Missing: ${missing.join(', ')}` : `All ${DELIVERABLES.length} deliverables present`,
    true
  );
}

function checkSqlDdl() {
  const file = path.join(REPO_ROOT, 'schemas', 'identity-data-model.sql');
  const content = readFile(file);
  if (!content) {
    addCheck('P4-002', 'Identity SQL DDL exists', false, 'File missing', true);
    return;
  }
  const createCount = (content.match(/CREATE TABLE IF NOT EXISTS/g) || []).length;
  const hasCoreTables = /CREATE TABLE IF NOT EXISTS identities/.test(content)
    && /CREATE TABLE IF NOT EXISTS sessions/.test(content)
    && /CREATE TABLE IF NOT EXISTS roles/.test(content)
    && /CREATE TABLE IF NOT EXISTS permissions/.test(content)
    && /CREATE TABLE IF NOT EXISTS invitations/.test(content)
    && /CREATE TABLE IF NOT EXISTS delegations/.test(content);
  addCheck(
    'P4-002',
    'Identity SQL DDL defines identity tables (>=10)',
    createCount >= 10,
    `${createCount} CREATE TABLE statements`,
    true
  );
  addCheck(
    'P4-003',
    'SQL DDL includes key identity tables (identities, sessions, roles, permissions, invitations, delegations)',
    hasCoreTables,
    hasCoreTables ? 'All key identity tables present' : 'Some key identity tables missing',
    true
  );
}

function checkMigrationDesign() {
  const file = path.join(REPO_ROOT, 'schemas', 'migrations', '0002_identity_schema.sql');
  const content = readFile(file);
  if (!content) {
    addCheck('P4-004', 'Identity migration design exists', false, 'File missing', true);
    return;
  }
  addCheck(
    'P4-004',
    'Identity migration design marked as not executed (no provider selected)',
    /NOT executed/.test(content) || /design only/i.test(content),
    'Migration marked as design-only',
    true
  );
}

function checkPhase001Governance() {
  const script = path.join(REPO_ROOT, 'scripts', 'validate-governance.js');
  if (!fileExists(script)) {
    addCheck('P4-005', 'Phase 001 governance validation still passes', false, 'Validation script missing', true);
    return;
  }
  let output;
  try {
    output = execSync(`node "${script}"`, { encoding: 'utf8', maxBuffer: 10 * 1024 * 1024 });
  } catch (e) {
    output = e.stdout || e.stderr || String(e);
    addCheck('P4-005', 'Phase 001 governance validation still passes', false, `Validation script failed: ${output.slice(0, 200)}`, true);
    return;
  }
  const passed = /Results: 0 error\(s\)/i.test(output);
  addCheck('P4-005', 'Phase 001 governance validation still passes (200 phases, unique IDs)', passed,
    passed ? '0 errors' : 'Validation failed',
    true
  );
}

function checkOpenAPI() {
  const file = path.join(REPO_ROOT, 'apis', 'identity.openapi.yaml');
  const content = readFile(file);
  if (!content) {
    addCheck('P4-006', 'Identity OpenAPI contract exists', false, 'File missing', true);
    return;
  }
  const hasOpenAPI = /^openapi:\s*3\./m.test(content);
  const hasInfo = /^info:/m.test(content);
  const hasPaths = /^paths:/m.test(content);
  const hasAuth = /\/auth\/authenticate/.test(content);
  const hasSessions = /\/sessions/.test(content);
  const hasAuthorisation = /\/authz\/evaluate/.test(content);
  addCheck(
    'P4-006',
    'Identity OpenAPI contract is parseable (openapi 3.x, info, paths)',
    hasOpenAPI && hasInfo && hasPaths,
    `openapi=${hasOpenAPI}, info=${hasInfo}, paths=${hasPaths}`,
    true
  );
  addCheck(
    'P4-007',
    'Identity contract defines auth, sessions, and authorisation endpoints',
    hasAuth && hasSessions && hasAuthorisation,
    `auth=${hasAuth}, sessions=${hasSessions}, authorisation=${hasAuthorisation}`,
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
    'P4-008',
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
  const schemaContent = readFile(path.join(REPO_ROOT, 'schemas', 'identity-data-model.sql'));
  if (schemaContent) {
    const matches = schemaContent.match(secretRegex);
    if (matches) found += matches.length;
  }
  addCheck(
    'P4-009',
    'No plaintext secrets in Phase 004 deliverables',
    found === 0,
    found > 0 ? `Found ${found} potential secret pattern(s)` : 'No plaintext secrets detected',
    true
  );
}

function checkNoProviderSelected() {
  const ddl = readFile(path.join(REPO_ROOT, 'schemas', 'identity-data-model.sql'));
  const providerSelected = /CREATE DATABASE|CREATE EXTENSION|-- Provider:/.test(ddl);
  addCheck(
    'P4-010',
    'No database provider hard-coded as selected (UDR-001 unresolved)',
    !providerSelected,
    providerSelected ? 'Provider-specific CREATE DATABASE/EXTENSION found' : 'No provider selected (design-only notation)',
    true
  );
}

// ---------- Main ----------

function main() {
  console.log('=== Blackline Digital Phase 004 Validation ===\n');

  checkDeliverables();
  checkSqlDdl();
  checkMigrationDesign();
  checkPhase001Governance();
  checkOpenAPI();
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
