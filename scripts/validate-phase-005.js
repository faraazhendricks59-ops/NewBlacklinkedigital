#!/usr/bin/env node
'use strict';

/**
 * Blackline Digital Phase 005 Validation Script
 *
 * Validates Phase 005 Security, Privacy & Trust Architecture deliverables:
 * - All 24 deliverables exist
 * - JSON schemas are valid JSON
 * - SQL DDL is structured (CREATE TABLE statements)
 * - Migration design exists and is design-only
 * - Phase 001 governance validation still passes (200 phases intact)
 * - No frontend implementation phases in roadmap
 * - No plaintext secrets in deliverables
 * - No database provider hard-coded as selected (UDR-001 unresolved)
 * - Threat register has threats defined
 * - Security requirements traceability defined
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
const RESULTS_FILE = path.join(RESULTS_DIR, 'validation-results-phase-005.yml');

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

function checkDeliverables() {
  let missing = [];
  for (const d of DELIVERABLES) {
    if (!fileExists(path.join(REPO_ROOT, d))) missing.push(d);
  }
  addCheck(
    'P5-001',
    'All 24 Phase 005 deliverables exist',
    missing.length === 0,
    missing.length > 0 ? `Missing: ${missing.join(', ')}` : `All ${DELIVERABLES.length} deliverables present`,
    true
  );
}

function checkJsonSchemas() {
  const schemaFiles = [
    'schemas/security-policy.schema.json',
    'schemas/threat-register.schema.json',
    'schemas/security-event.schema.json',
    'schemas/risk-scoring.model.json',
  ];
  let allValid = true;
  let details = [];
  for (const sf of schemaFiles) {
    const content = readFile(path.join(REPO_ROOT, sf));
    if (!content) {
      allValid = false;
      details.push(`${sf}: missing`);
      continue;
    }
    try {
      JSON.parse(content);
      details.push(`${sf}: valid`);
    } catch (e) {
      allValid = false;
      details.push(`${sf}: invalid JSON (${e.message})`);
    }
  }
  addCheck(
    'P5-002',
    'Security JSON schemas are valid JSON',
    allValid,
    details.join('; '),
    true
  );
}

function checkSqlDdl() {
  const file = path.join(REPO_ROOT, 'schemas', 'security-data-model.sql');
  const content = readFile(file);
  if (!content) {
    addCheck('P5-003', 'Security SQL DDL exists', false, 'File missing', true);
    return;
  }
  const createCount = (content.match(/CREATE TABLE IF NOT EXISTS/g) || []).length;
  const hasCoreTables = /CREATE TABLE IF NOT EXISTS security_policy_decisions/.test(content)
    && /CREATE TABLE IF NOT EXISTS threat_register/.test(content)
    && /CREATE TABLE IF NOT EXISTS security_audit_events/.test(content)
    && /CREATE TABLE IF NOT EXISTS security_exceptions/.test(content);
  addCheck(
    'P5-003',
    'Security SQL DDL defines security tables (>=4)',
    createCount >= 4,
    `${createCount} CREATE TABLE statements`,
    true
  );
  addCheck(
    'P5-004',
    'Security DDL includes key tables (policy decisions, threat register, audit events, exceptions)',
    hasCoreTables,
    hasCoreTables ? 'All key security tables present' : 'Some key security tables missing',
    true
  );
}

function checkMigrationDesign() {
  const file = path.join(REPO_ROOT, 'schemas', 'migrations', '0003_security_schema.sql');
  const content = readFile(file);
  if (!content) {
    addCheck('P5-005', 'Security migration design exists', false, 'File missing', true);
    return;
  }
  addCheck(
    'P5-005',
    'Security migration design marked as not executed (no provider selected)',
    /NOT executed/.test(content) || /design only/i.test(content),
    'Migration marked as design-only',
    true
  );
}

function checkPhase001Governance() {
  const script = path.join(REPO_ROOT, 'scripts', 'validate-governance.js');
  if (!fileExists(script)) {
    addCheck('P5-006', 'Phase 001 governance validation still passes', false, 'Validation script missing', true);
    return;
  }
  let output;
  try {
    output = execSync(`node "${script}"`, { encoding: 'utf8', maxBuffer: 10 * 1024 * 1024 });
  } catch (e) {
    output = e.stdout || e.stderr || String(e);
    addCheck('P5-006', 'Phase 001 governance validation still passes', false, `Validation script failed: ${output.slice(0, 200)}`, true);
    return;
  }
  const passed = /Results: 0 error\(s\)/i.test(output);
  addCheck('P5-006', 'Phase 001 governance validation still passes (200 phases, unique IDs)', passed,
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
    'P5-007',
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
  const schemaContent = readFile(path.join(REPO_ROOT, 'schemas', 'security-data-model.sql'));
  if (schemaContent) {
    const matches = schemaContent.match(secretRegex);
    if (matches) found += matches.length;
  }
  addCheck(
    'P5-008',
    'No plaintext secrets in Phase 005 deliverables',
    found === 0,
    found > 0 ? `Found ${found} potential secret pattern(s)` : 'No plaintext secrets detected',
    true
  );
}

function checkNoProviderSelected() {
  const ddl = readFile(path.join(REPO_ROOT, 'schemas', 'security-data-model.sql'));
  const providerSelected = /CREATE DATABASE|CREATE EXTENSION|-- Provider:/.test(ddl);
  addCheck(
    'P5-009',
    'No database provider hard-coded as selected (UDR-001 unresolved)',
    !providerSelected,
    providerSelected ? 'Provider-specific CREATE DATABASE/EXTENSION found' : 'No provider selected (design-only notation)',
    true
  );
}

function checkThreatRegister() {
  const file = path.join(REPO_ROOT, 'BLACKLINE_INITIAL_THREAT_REGISTER.md');
  const content = readFile(file);
  if (!content) {
    addCheck('P5-010', 'Initial threat register exists', false, 'File missing', true);
    return;
  }
  const threatIds = content.match(/SEC-THREAT-\d{4}/g) || [];
  const unique = new Set(threatIds);
  addCheck(
    'P5-010',
    'Initial threat register has threats defined',
    unique.size > 0,
    `${unique.size} unique threat IDs defined`,
    true
  );
}

function checkTraceability() {
  const file = path.join(REPO_ROOT, 'BLACKLINE_SECURITY_REQUIREMENTS_TRACEABILITY.md');
  const content = readFile(file);
  if (!content) {
    addCheck('P5-011', 'Security requirements traceability matrix exists', false, 'File missing', true);
    return;
  }
  const hasIdentifierScheme = /SEC-REQ-\{DOMAIN\}-\{NNNN\}/.test(content);
  const hasTraceabilityFields = /Requirement ID/.test(content) && /Verification method/.test(content);
  addCheck(
    'P5-011',
    'Security requirements traceability matrix defined with identifiers and verification methods',
    hasIdentifierScheme && hasTraceabilityFields,
    `identifier scheme=${hasIdentifierScheme}, traceability fields=${hasTraceabilityFields}`,
    true
  );
}

// ---------- Main ----------

function main() {
  console.log('=== Blackline Digital Phase 005 Validation ===\n');

  checkDeliverables();
  checkJsonSchemas();
  checkSqlDdl();
  checkMigrationDesign();
  checkPhase001Governance();
  checkNoFrontend();
  checkNoSecrets();
  checkNoProviderSelected();
  checkThreatRegister();
  checkTraceability();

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
