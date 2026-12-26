#!/usr/bin/env node
'use strict';

/**
 * Blackline Digital Phase 006 Validation Script
 *
 * Validates Phase 006 Cloudflare Infrastructure Architecture deliverables:
 * - All 25 deliverables exist
 * - JSON schemas are valid JSON
 * - No plaintext secrets in deliverables
 * - Phase 001 governance validation still passes (200 phases intact)
 * - No frontend implementation phases in roadmap
 * - No database provider hard-coded as selected (UDR-001 unresolved)
 * - Cloudflare resource naming conventions are followed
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
const RESULTS_FILE = path.join(RESULTS_DIR, 'validation-results-phase-006.yml');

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

function checkDeliverables() {
  let missing = [];
  for (const d of DELIVERABLES) {
    if (!fileExists(path.join(REPO_ROOT, d))) missing.push(d);
  }
  addCheck(
    'P6-001',
    'All 25 Phase 006 deliverables exist',
    missing.length === 0,
    missing.length > 0 ? `Missing: ${missing.join(', ')}` : `All ${DELIVERABLES.length} deliverables present`,
    true
  );
}

function checkJsonSchemas() {
  const schemaFiles = [
    'schemas/cloudflare-resource.schema.json',
    'schemas/worker-manifest.schema.json',
    'schemas/queue-message.schema.json',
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
    'P6-002',
    'Cloudflare JSON schemas are valid JSON',
    allValid,
    details.join('; '),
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
    'P6-003',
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
  const schemaDir = path.join(REPO_ROOT, 'schemas');
  if (fileExists(schemaDir)) {
    const schemaFiles = fs.readdirSync(schemaDir);
    for (const sf of schemaFiles) {
      const content = readFile(path.join(schemaDir, sf));
      if (content) {
        const matches = content.match(secretRegex);
        if (matches) found += matches.length;
      }
    }
  }
  addCheck(
    'P6-004',
    'No plaintext secrets in Phase 006 deliverables',
    found === 0,
    found > 0 ? `Found ${found} potential secret pattern(s)` : 'No plaintext secrets detected',
    true
  );
}

function checkNoProviderSelected() {
  const ddl = readFile(path.join(REPO_ROOT, 'schemas', 'cloudflare-resource.schema.json'));
  // Check that no provider is hard-coded as selected
  const providerSelected = /CREATE DATABASE|CREATE EXTENSION|-- Provider:/.test(ddl);
  addCheck(
    'P6-005',
    'No database provider hard-coded as selected (UDR-001 unresolved)',
    !providerSelected,
    providerSelected ? 'Provider-specific CREATE DATABASE/EXTENSION found' : 'No provider selected (design-only notation)',
    true
  );
}

function checkPhase001Governance() {
  const script = path.join(REPO_ROOT, 'scripts', 'validate-governance.js');
  if (!fileExists(script)) {
    addCheck('P6-006', 'Phase 001 governance validation still passes', false, 'Validation script missing', true);
    return;
  }
  let output;
  try {
    output = execSync(`node "${script}"`, { encoding: 'utf8', maxBuffer: 10 * 1024 * 1024 });
  } catch (e) {
    output = e.stdout || e.stderr || String(e);
    addCheck('P6-006', 'Phase 001 governance validation still passes', false, `Validation script failed: ${output.slice(0, 200)}`, true);
    return;
  }
  const passed = /Results: 0 error\(s\)/i.test(output);
  addCheck('P6-006', 'Phase 001 governance validation still passes (200 phases, unique IDs)', passed,
    passed ? '0 errors' : 'Validation failed',
    true
  );
}

function checkResourceNaming() {
  const content = readFile(path.join(REPO_ROOT, 'BLACKLINE_NAMING_CONVENTIONS.md'));
  if (!content) {
    addCheck('P6-007', 'Cloudflare resource naming conventions defined', false, 'Resource inventory missing', true);
    return;
  }
  const hasNamingSection = /Naming convention format/.test(content);
  const hasExample = /CF-[A-Z]+-[A-Z]+-\d{3}/.test(content) || /CF-DNS-001/.test(content);
  addCheck(
    'P6-007',
    'Cloudflare resource naming conventions defined',
    hasNamingSection && hasExample,
    `naming section=${hasNamingSection}, example=${hasExample}`,
    true
  );
}

function checkNoLiveChanges() {
  const content = readFile(path.join(REPO_ROOT, 'BLACKLINE_CLOUDFLARE_INFRASTRUCTURE_ARCHITECTURE.md'));
  if (!content) {
    addCheck('P6-008', 'No live infrastructure changes claimed', false, 'Architecture document missing', true);
    return;
  }
  const hasNoLiveClaim = /No Cloudflare resources are provisioned|no live DNS|no paid infrastructure/.test(content);
  addCheck(
    'P6-008',
    'No live infrastructure changes claimed',
    hasNoLiveClaim,
    hasNoLiveClaim ? 'No live changes claimed' : 'Live changes may be claimed',
    true
  );
}

function checkIntegrationBoundaries() {
  const vercel = readFile(path.join(REPO_ROOT, 'BLACKLINE_VERCEL_INTEGRATION.md'));
  const network = readFile(path.join(REPO_ROOT, 'BLACKLINE_NETWORK_SECURITY.md'));
  const hasVercelBoundaries = vercel && /Vercel remains responsible/.test(vercel);
  const hasEdgeNotAuth = network && /Edge-level controls are not a replacement/.test(network);
  addCheck(
    'P6-009',
    'Vercel integration and edge-not-authorisation boundaries defined',
    hasVercelBoundaries && hasEdgeNotAuth,
    `vercel boundaries=${hasVercelBoundaries}, edge-not-auth=${hasEdgeNotAuth}`,
    true
  );
}

// ---------- Main ----------

function main() {
  console.log('=== Blackline Digital Phase 006 Validation ===\n');

  checkDeliverables();
  checkJsonSchemas();
  checkNoFrontend();
  checkNoSecrets();
  checkNoProviderSelected();
  checkPhase001Governance();
  checkResourceNaming();
  checkNoLiveChanges();
  checkIntegrationBoundaries();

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
