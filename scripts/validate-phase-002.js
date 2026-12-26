#!/usr/bin/env node
'use strict';

/**
 * Blackline Digital Phase 002 Validation Script
 *
 * Validates Phase 002 Core Platform deliverables:
 * - All 20 deliverables exist
 * - JSON Schema is valid
 * - OpenAPI contract is parseable
 * - SQL DDL contains expected CREATE TABLE statements
 * - Phase 001 governance validation still passes (200 phases, unique IDs, etc.)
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
const RESULTS_FILE = path.join(RESULTS_DIR, 'validation-results-phase-002.yml');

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

function checkDeliverables() {
  let missing = [];
  for (const d of DELIVERABLES) {
    if (!fileExists(path.join(REPO_ROOT, d))) missing.push(d);
  }
  addCheck(
    'P2-001',
    'All 20 Phase 002 deliverables exist',
    missing.length === 0,
    missing.length > 0 ? `Missing: ${missing.join(', ')}` : `All ${DELIVERABLES.length} deliverables present`,
    true
  );
}

function checkJsonSchema() {
  const file = path.join(REPO_ROOT, 'schemas', 'service-registry.schema.json');
  const content = readFile(file);
  if (!content) {
    addCheck('P2-002', 'Service registry JSON Schema exists', false, 'File missing', true);
    return;
  }
  let parsed;
  try {
    parsed = JSON.parse(content);
  } catch (e) {
    addCheck('P2-002', 'Service registry JSON Schema is valid JSON', false, `Invalid JSON: ${e.message}`, true);
    return;
  }
  addCheck('P2-002', 'Service registry JSON Schema is valid JSON', true, 'Valid JSON', false);
  addCheck(
    'P2-003',
    'Service registry Schema has $schema and required fields',
    Boolean(parsed['$schema'] && Array.isArray(parsed.required) && parsed.required.length > 0),
    parsed['$schema'] ? `Has $schema; ${parsed.required.length} required fields` : 'Missing $schema or required fields',
    true
  );
}

function checkOpenAPI() {
  const file = path.join(REPO_ROOT, 'apis', 'core-platform.openapi.yaml');
  const content = readFile(file);
  if (!content) {
    addCheck('P2-004', 'OpenAPI contract exists', false, 'File missing', true);
    return;
  }
  // Lightweight validation: check for openapi version and key sections
  const hasOpenAPI = /^openapi:\s*3\./m.test(content);
  const hasInfo = /^info:/m.test(content);
  const hasPaths = /^paths:/m.test(content);
  const hasServiceReg = /\/services:/m.test(content);
  const hasDiscovery = /\/discovery:/m.test(content);
  const hasEmergency = /\/emergency:/m.test(content);
  addCheck(
    'P2-004',
    'OpenAPI contract is parseable (openapi 3.x, info, paths)',
    hasOpenAPI && hasInfo && hasPaths,
    `openapi=${hasOpenAPI}, info=${hasInfo}, paths=${hasPaths}`,
    true
  );
  addCheck(
    'P2-005',
    'OpenAPI contract defines service registration endpoint',
    hasServiceReg,
    hasServiceReg ? 'Defines /services' : 'Missing /services endpoint',
    true
  );
  addCheck(
    'P2-005b',
    'OpenAPI contract defines discovery and emergency endpoints',
    hasDiscovery && hasEmergency,
    `discovery=${hasDiscovery}, emergency=${hasEmergency}`,
    true
  );
}

function checkSqlDdl() {
  const file = path.join(REPO_ROOT, 'schemas', 'core-platform.sql');
  const content = readFile(file);
  if (!content) {
    addCheck('P2-006', 'SQL DDL exists', false, 'File missing', true);
    return;
  }
  const createTableCount = (content.match(/CREATE TABLE IF NOT EXISTS/g) || []).length;
  const hasPlatformServices = /CREATE TABLE IF NOT EXISTS platform_services/.test(content);
  const hasServiceCapabilities = /CREATE TABLE IF NOT EXISTS service_capabilities/.test(content);
  const hasConfigurations = /CREATE TABLE IF NOT EXISTS platform_configurations/.test(content);
  const hasEmergencyRecords = /CREATE TABLE IF NOT EXISTS emergency_control_records/.test(content);
  addCheck(
    'P2-006',
    'SQL DDL defines core platform tables',
    createTableCount >= 10,
    `${createTableCount} CREATE TABLE statements`,
    true
  );
  addCheck(
    'P2-007',
    'SQL DDL includes platform_services, service_capabilities, platform_configurations, emergency_control_records',
    hasPlatformServices && hasServiceCapabilities && hasConfigurations && hasEmergencyRecords,
    `platform_services=${hasPlatformServices}, service_capabilities=${hasServiceCapabilities}, platform_configurations=${hasConfigurations}, emergency_control_records=${hasEmergencyRecords}`,
    true
  );
}

function checkPhase001Governance() {
  // Run Phase 001 governance validation to ensure 200-phase roadmap still intact
  const script = path.join(REPO_ROOT, 'scripts', 'validate-governance.js');
  if (!fileExists(script)) {
    addCheck('P2-008', 'Phase 001 governance validation still passes', false, 'Validation script missing', true);
    return;
  }
  let output;
  try {
    output = execSync(`node "${script}"`, { encoding: 'utf8', maxBuffer: 10 * 1024 * 1024 });
  } catch (e) {
    output = e.stdout || e.stderr || String(e);
    addCheck('P2-008', 'Phase 001 governance validation still passes', false, `Validation script failed: ${output.slice(0, 200)}`, true);
    return;
  }
  const passed = /Results: 0 error\(s\)/i.test(output);
  addCheck('P2-008', 'Phase 001 governance validation still passes (200 phases, unique IDs)', passed,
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
    'P2-009',
    'No frontend implementation phases in backend roadmap',
    found === 0,
    found > 0 ? `Found ${found} frontend-related phase title(s)` : 'No frontend implementation phases detected',
    true
  );
}

function checkNoSecrets() {
  // Scan deliverables for obvious secret patterns (API keys, passwords, tokens)
  const secretRegex = /(api[_-]?key|password|secret|token)\s*[:=]\s*["']?[A-Za-z0-9+/=]{20,}["']?/gi;
  let found = 0;
  for (const d of DELIVERABLES) {
    const content = readFile(path.join(REPO_ROOT, d));
    if (content) {
      const matches = content.match(secretRegex);
      if (matches) found += matches.length;
    }
  }
  addCheck(
    'P2-010',
    'No plaintext secrets in Phase 002 deliverables',
    found === 0,
    found > 0 ? `Found ${found} potential secret pattern(s)` : 'No plaintext secrets detected',
    true
  );
}

// ---------- Main ----------

function main() {
  console.log('=== Blackline Digital Phase 002 Validation ===\n');

  checkDeliverables();
  checkJsonSchema();
  checkOpenAPI();
  checkSqlDdl();
  checkPhase001Governance();
  checkNoFrontend();
  checkNoSecrets();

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
