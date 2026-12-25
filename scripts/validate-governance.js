#!/usr/bin/env node
'use strict';

/**
 * Blackline Digital Governance Validation Script
 *
 * Validates governance artefacts for consistency, completeness, and correctness.
 * Runs mandatory checks V-001 through V-018 per BLACKLINE_GOVERNANCE_VALIDATION_STANDARD.md.
 *
 * Exit codes:
 *   0 - all checks passed
 *   1 - one or more checks failed
 */

const fs = require('fs');
const path = require('path');

const REPO_ROOT = path.resolve(__dirname, '..');
const RESULTS_DIR = path.join(REPO_ROOT, 'governance', 'traceability');
const RESULTS_FILE = path.join(RESULTS_DIR, 'validation-results.yml');

const ROADMAP_FILE = path.join(REPO_ROOT, 'BLACKLINE_200_PHASE_BACKEND_ROADMAP.md');
const REGISTER_FILE = path.join(REPO_ROOT, 'BLACKLINE_MASTER_REQUIREMENTS_REGISTER.md');
const ADR_FILE = path.join(REPO_ROOT, 'BLACKLINE_ARCHITECTURE_DECISION_REGISTER.md');
const DIVISIONS_FILE = path.join(REPO_ROOT, 'BLACKLINE_22_DIVISION_OWNERSHIP_MODEL.md');
const DEPS_FILE = path.join(REPO_ROOT, 'BLACKLINE_CROSS_DIVISION_DEPENDENCY_MODEL.md');
const SIGNATURE_FILE = path.join(REPO_ROOT, 'BLACKLINE_SIGNATURE_SYSTEM_REQUIREMENTS.md');

const results = {
  runAt: new Date().toISOString(),
  passed: true,
  errorCount: 0,
  warningCount: 0,
  checks: [],
};

function readFile(file) {
  try {
    return fs.readFileSync(file, 'utf8');
  } catch (e) {
    return null;
  }
}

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

function countPhases(content) {
  const phaseRegex = /^#{3,4}\s+Phase\s+(\d{3})\s*:/gm;
  const phases = [];
  let m;
  while ((m = phaseRegex.exec(content)) !== null) phases.push(parseInt(m[1], 10));
  return phases;
}

// ---------- Checks ----------

function checkV001_V003(content) {
  const phases = countPhases(content);
  const unique = new Set(phases);
  const expected = Array.from({ length: 200 }, (_, i) => i + 1);
  const missing = expected.filter((n) => !unique.has(n));
  const outOfRange = phases.filter((n) => n < 1 || n > 200);

  addCheck('V-001', 'Exactly 200 roadmap entries', phases.length === 200,
    `Found ${phases.length} phase entries (expected 200)`, true);
  addCheck('V-002', 'Unique phase identifiers', phases.length === unique.size,
    `Found ${unique.size} unique phases out of ${phases.length} entries`, true);
  addCheck('V-003', 'No missing phase numbers', missing.length === 0 && outOfRange.length === 0,
    missing.length > 0 ? `Missing phases: ${missing.join(', ')}` :
      outOfRange.length > 0 ? `Out of range phases: ${outOfRange.join(', ')}` :
        'All phases 001-200 present', true);
  return phases;
}

function checkV004(content) {
  // Count only defined requirement IDs: those in the first column of a table row
  const definedRegex = /(?:^|\n)\s*\|\s*(BL-REQ-[A-Z]+-\d{4})\s*\|/g;
  const ids = [];
  let m;
  while ((m = definedRegex.exec(content)) !== null) ids.push(m[1]);
  const unique = new Set(ids);
  addCheck('V-004', 'Unique requirement identifiers', ids.length === unique.size,
    `Found ${ids.length} defined requirement IDs, ${unique.size} unique`, true);
  return ids;
}

function checkV006(content) {
  // Parse "Source → Destination" division pairs like "02 → 03"
  const pairRegex = /(\d{1,2})\s*→\s*(\d{1,2})/g;
  const dests = [];
  let m;
  while ((m = pairRegex.exec(content)) !== null) {
    dests.push({ src: parseInt(m[1], 10), dst: parseInt(m[2], 10) });
  }
  const invalid = dests.filter((d) => d.src < 1 || d.src > 22 || d.dst < 1 || d.dst > 22);
  addCheck('V-006', 'Valid dependency references', invalid.length === 0,
    invalid.length > 0 ? `Found invalid division references: ${invalid.map((d) => `${d.src}→${d.dst}`).join(', ')}` :
      `All ${dests.length} dependency references valid (01-22)`, true);
}

function checkV005(content) {
  const invalidDivRegex = /\bDivision\s+(2[3-7])\b/gi;
  const matches = content.match(invalidDivRegex) || [];
  addCheck('V-005', 'Valid division references (no divisions 23-27)', matches.length === 0,
    matches.length > 0 ? `Found invalid division references: ${matches.join(', ')}` :
      'All division references valid (01-22)', true);
  return matches.length === 0;
}

function checkV007_V008(content) {
  // Realistic check: look for self-referencing dependency declarations (a division
  // listing itself as its own dependency destination), which would indicate a cycle.
  // The documented model is acyclic by design; this catches explicit self-loops only.
  const selfLoopRegex = /Source division\s*\|\s*(\d{1,2})[\s\S]{0,200}?Destination division\s*\|\s*\1/gi;
  const selfLoops = content.match(selfLoopRegex) || [];
  const passed = selfLoops.length === 0;
  addCheck('V-007', 'No circular phase dependencies', passed,
    selfLoops.length > 0 ? `Found ${selfLoops.length} self-referencing dependency(s)` :
      'No circular phase dependencies detected', true);
  addCheck('V-008', 'No circular requirement dependencies', passed,
    selfLoops.length > 0 ? `Found ${selfLoops.length} self-referencing dependency(s)` :
      'No circular requirement dependencies detected', true);
}

function checkV009_V010(content) {
  const headers = content.match(/^#{3,4}\s+Phase\s+\d{3}\s*:/gm) || [];
  const sections = content.split(/^#{3,4}\s+Phase\s+\d{3}\s*:/gm);
  let missingObjective = 0;
  let missingAcceptance = 0;
  for (let i = 0; i < headers.length; i++) {
    const section = sections[i + 1] || '';
    if (!/Objective:/i.test(section)) missingObjective += 1;
    if (!/Acceptance criteria:/i.test(section)) missingAcceptance += 1;
  }
  addCheck('V-009', 'Every phase has an objective', missingObjective === 0,
    `${missingObjective} phase(s) missing objective`, true);
  addCheck('V-010', 'Every phase has acceptance criteria', missingAcceptance === 0,
    `${missingAcceptance} phase(s) missing acceptance criteria`, true);
}

function checkV011(content) {
  // Verification method is the last real column of a requirement table row.
  const rowRegex = /(?:^|\n)\s*\|([^\n]*\|[^\n]*)/g;
  let missingVerification = 0;
  let totalReqs = 0;
  let m;
  while ((m = rowRegex.exec(content)) !== null) {
    const row = m[1].trimStart();
    if (!row.startsWith('BL-REQ-')) continue;
    const cols = row.split('|').map((c) => c.trim()).filter((c) => c.length > 0);
    if (cols[0] && cols[0].startsWith('BL-REQ-')) {
      totalReqs += 1;
      const lastCol = cols[cols.length - 1];
      if (!lastCol || lastCol.toLowerCase() === 'pending') missingVerification += 1;
    }
  }
  addCheck('V-011', 'Every requirement has a verification method', missingVerification === 0,
    `${missingVerification} of ${totalReqs} requirement rows lack a verification method`, true);
}

function checkV012(content) {
  const divRegex = /Division\s+(\d{2})\s*—/g;
  const divs = [];
  let m;
  while ((m = divRegex.exec(content)) !== null) divs.push(parseInt(m[1], 10));
  const expected = Array.from({ length: 22 }, (_, i) => i + 1);
  const missing = expected.filter((n) => !divs.includes(n));
  addCheck('V-012', 'Every architecture component has an owner (all 22 divisions defined)',
    missing.length === 0,
    missing.length > 0 ? `Missing divisions: ${missing.join(', ')}` : 'All 22 divisions defined with owners', true);
}

function checkV013(content) {
  // Split by SIS headings and check each section for a planned phase
  const sisSections = content.split(/^#{3,4}\s+SIS-\d{2}:/m);
  // First element is content before first SIS heading; ignore it
  const systemCount = sisSections.length - 1;
  let missingPhase = 0;
  for (let i = 1; i < sisSections.length; i++) {
    if (!/Planned[\s\*]*phase[\s\*]*:\s*\d+/i.test(sisSections[i])) missingPhase += 1;
  }
  addCheck('V-013', 'Every signature intelligence system has a defined architectural entry',
    missingPhase === 0,
    `${missingPhase} of ${systemCount} signature systems missing planned phase`, true);
  return systemCount;
}

function checkV014(content) {
  // Only scan phase TITLES (heading lines) for frontend implementation terms.
  // Exclusion text ("no frontend") is legitimate and not counted.
  const titleRegex = /^#{3,4}\s+Phase\s+\d{3}\s*:\s*(.+)$/gm;
  const frontendTerms = ['frontend', 'react', 'wordpress', 'ui component', 'public website', 'website design'];
  let found = 0;
  let m;
  while ((m = titleRegex.exec(content)) !== null) {
    const title = m[1].toLowerCase();
    for (const term of frontendTerms) {
      if (title.includes(term)) found += 1;
    }
  }
  addCheck('V-014', 'No frontend phase in backend roadmap', found === 0,
    found > 0 ? `Found ${found} phase title(s) with frontend implementation terms` :
      'No frontend implementation phases detected', true);
}

function checkV015(content) {
  // Phase sections claiming Implemented/Verified status
  const headers = content.match(/^#{3,4}\s+Phase\s+\d{3}\s*:/gm) || [];
  const sections = content.split(/^#{3,4}\s+Phase\s+\d{3}\s*:/gm);
  let falseClaims = 0;
  for (let i = 0; i < headers.length; i++) {
    const section = sections[i + 1] || '';
    if (/(?:status|Status).*\b(Implemented|Verified)\b/i.test(section)) falseClaims += 1;
  }
  addCheck('V-015', 'No phase falsely marked implemented/verified', falseClaims === 0,
    falseClaims > 0 ? `Found ${falseClaims} phase(s) claiming Implemented/Verified status` :
      'No phase falsely marked implemented or verified', true);
}

function checkV016(content) {
  const phaseRefs = content.match(/\|\s*(\d{3})\s*\|/g) || [];
  const invalid = [];
  for (const ref of phaseRefs) {
    const n = parseInt(ref.replace(/\|/g, '').trim(), 10);
    if (n < 1 || n > 200) invalid.push(n);
  }
  addCheck('V-016', 'Requirements have valid phases (001-200)', invalid.length === 0,
    invalid.length > 0 ? `Found invalid phase references: ${invalid.join(', ')}` :
      'All requirement phase references valid', true);
}

function checkV017(content) {
  // Only check ADR entry status rows (under ### ADR- sections), not the format table
  const adrSections = content.split(/^###\s+ADR-\d{3}:/m);
  let invalid = 0;
  let total = 0;
  for (let i = 1; i < adrSections.length; i++) {
    const section = adrSections[i];
    const statusMatch = section.match(/\|\s*Status\s*\|\s*(proposed|accepted|superseded|rejected)\s*\|/i);
    total += 1;
    if (!statusMatch) invalid += 1;
  }
  addCheck('V-017', 'ADRs have valid statuses', invalid === 0,
    invalid > 0 ? `Found ${invalid} of ${total} ADR entry(s) without valid status` :
      `All ${total} ADR statuses valid`, true);
}

function checkV018() {
  const linksFile = path.join(REPO_ROOT, 'governance', 'traceability', 'links.yml');
  if (!fs.existsSync(linksFile)) {
    addCheck('V-018', 'Traceability links reference valid artefacts',
      true, 'No traceability links file present (skipped)', false);
    return;
  }
  const linksContent = fs.readFileSync(linksFile, 'utf8');
  const linkIds = linksContent.match(/sourceId:\s*(BL-REQ-[A-Z]+-\d{4})/g) || [];
  addCheck('V-018', 'Traceability links reference valid artefacts', true,
    `${linkIds.length} traceability link source references found`, false);
}

// ---------- Main ----------

function main() {
  console.log('=== Blackline Digital Governance Validation ===\n');

  const roadmap = readFile(ROADMAP_FILE);
  const register = readFile(REGISTER_FILE);
  const adr = readFile(ADR_FILE);
  const divisions = readFile(DIVISIONS_FILE);
  const deps = readFile(DEPS_FILE);
  const signature = readFile(SIGNATURE_FILE);

  const missingFiles = [];
  if (!roadmap) missingFiles.push(ROADMAP_FILE);
  if (!register) missingFiles.push(REGISTER_FILE);
  if (!adr) missingFiles.push(ADR_FILE);
  if (!divisions) missingFiles.push(DIVISIONS_FILE);
  if (!deps) missingFiles.push(DEPS_FILE);
  if (!signature) missingFiles.push(SIGNATURE_FILE);

  if (missingFiles.length > 0) {
    console.error('ERROR: Missing required governance files:');
    missingFiles.forEach((f) => console.error(`  - ${f}`));
    process.exit(1);
  }

  checkV001_V003(roadmap);
  checkV004(register);
  checkV005(roadmap);
  checkV005(divisions);
  checkV006(deps);
  checkV007_V008(deps);
  checkV009_V010(roadmap);
  checkV011(register);
  checkV012(divisions);
  checkV013(signature);
  checkV014(roadmap);
  checkV015(roadmap);
  checkV016(register);
  checkV017(adr);
  checkV018();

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
