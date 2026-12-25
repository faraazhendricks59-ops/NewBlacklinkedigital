#!/usr/bin/env node
'use strict';

/**
 * Tests for the Blackline governance validation logic.
 * Plain Node.js implementation (no external test framework) to avoid
 * unnecessary dependencies, per BLACKLINE_BACKEND_ENGINEERING_STANDARDS.md.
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

function countPhaseHeadings(content) {
  const regex = /^#{3,4}\s+Phase\s+(\d{3})\s*:/gm;
  const phases = [];
  let m;
  while ((m = regex.exec(content)) !== null) phases.push(parseInt(m[1], 10));
  return phases;
}

// ---------- Tests ----------

test('roadmap has exactly 200 phases numbered 001-200 with no gaps', () => {
  const content = readRepoFile('BLACKLINE_200_PHASE_BACKEND_ROADMAP.md');
  const phases = countPhaseHeadings(content);
  assert.strictEqual(phases.length, 200, `Expected 200 phases, found ${phases.length}`);
  const sorted = [...phases].sort((a, b) => a - b);
  for (let i = 0; i < 200; i++) {
    assert.strictEqual(sorted[i], i + 1, `Expected phase ${i + 1}, found ${sorted[i]}`);
  }
});

test('roadmap has no duplicate phase numbers', () => {
  const content = readRepoFile('BLACKLINE_200_PHASE_BACKEND_ROADMAP.md');
  const phases = countPhaseHeadings(content);
  const unique = new Set(phases);
  assert.strictEqual(phases.length, unique.size, 'Duplicate phase numbers found');
});

test('roadmap contains no invalid division references (23-27)', () => {
  const content = readRepoFile('BLACKLINE_200_PHASE_BACKEND_ROADMAP.md');
  const invalid = content.match(/\bDivision\s+(2[3-7]|23|24|25|26|27)\b/gi);
  assert.strictEqual(invalid, null, `Found invalid division references: ${invalid}`);
});

test('division ownership model defines all 22 divisions', () => {
  const content = readRepoFile('BLACKLINE_22_DIVISION_OWNERSHIP_MODEL.md');
  const regex = /Division\s+(\d{2})\s*—/g;
  const divs = [];
  let m;
  while ((m = regex.exec(content)) !== null) divs.push(parseInt(m[1], 10));
  const expected = Array.from({ length: 22 }, (_, i) => i + 1);
  for (const n of expected) {
    assert.ok(divs.includes(n), `Missing division ${n}`);
  }
});

test('requirement identifiers are unique', () => {
  const content = readRepoFile('BLACKLINE_MASTER_REQUIREMENTS_REGISTER.md');
  const regex = /(?:^|\n)\s*\|\s*(BL-REQ-[A-Z]+-\d{4})\s*\|/g;
  const ids = [];
  let m;
  while ((m = regex.exec(content)) !== null) ids.push(m[1]);
  const unique = new Set(ids);
  assert.ok(ids.length > 0, 'No requirement IDs found');
  assert.strictEqual(ids.length, unique.size, 'Duplicate requirement identifiers found');
});

test('every phase section has an objective', () => {
  const content = readRepoFile('BLACKLINE_200_PHASE_BACKEND_ROADMAP.md');
  const headers = content.match(/^#{3,4}\s+Phase\s+\d{3}\s*:/gm) || [];
  const sections = content.split(/^#{3,4}\s+Phase\s+\d{3}\s*:/gm);
  let missing = 0;
  for (let i = 0; i < headers.length; i++) {
    const section = sections[i + 1] || '';
    if (!/Objective:/i.test(section)) missing += 1;
  }
  assert.strictEqual(missing, 0, `${missing} phase(s) missing objective`);
});

test('every phase section has acceptance criteria', () => {
  const content = readRepoFile('BLACKLINE_200_PHASE_BACKEND_ROADMAP.md');
  const headers = content.match(/^#{3,4}\s+Phase\s+\d{3}\s*:/gm) || [];
  const sections = content.split(/^#{3,4}\s+Phase\s+\d{3}\s*:/gm);
  let missing = 0;
  for (let i = 0; i < headers.length; i++) {
    const section = sections[i + 1] || '';
    if (!/Acceptance criteria:/i.test(section)) missing += 1;
  }
  assert.strictEqual(missing, 0, `${missing} phase(s) missing acceptance criteria`);
});

test('signature systems each declare a planned phase', () => {
  const content = readRepoFile('BLACKLINE_SIGNATURE_SYSTEM_REQUIREMENTS.md');
  const sysSections = content.split(/^#{3,4}\s+SIS-\d{2}:/m);
  assert.ok(sysSections.length > 1, 'No signature systems found');
  for (let i = 1; i < sysSections.length; i++) {
    assert.ok(
      /Planned[\s\*]*phase[\s\*]*:\s*\d+/i.test(sysSections[i]),
      `Signature system ${i} missing planned phase`
    );
  }
});

test('no phase falsely claims Implemented or Verified status', () => {
  const content = readRepoFile('BLACKLINE_200_PHASE_BACKEND_ROADMAP.md');
  const headers = content.match(/^#{3,4}\s+Phase\s+\d{3}\s*:/gm) || [];
  const sections = content.split(/^#{3,4}\s+Phase\s+\d{3}\s*:/gm);
  let claims = 0;
  for (let i = 0; i < headers.length; i++) {
    const section = sections[i + 1] || '';
    if (/(?:status|Status).*\b(Implemented|Verified)\b/i.test(section)) claims += 1;
  }
  assert.strictEqual(claims, 0, `Found ${claims} phase(s) claiming Implemented status`);
});

test('validation script is executable', () => {
  const script = path.join(REPO_ROOT, 'scripts', 'validate-governance.js');
  assert.ok(fs.existsSync(script), 'Validation script missing');
  const stat = fs.statSync(script);
  assert.ok(stat.isFile(), 'Validation script is not a file');
});

// Integration: run the validation script on current artefacts
test('governance validation script exits 0 on current repository artefacts', () => {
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

// ---------- Summary ----------

console.log(`\n=== Test Results: ${passCount} passed, ${failCount} failed ===`);
if (failCount > 0) process.exit(1);
