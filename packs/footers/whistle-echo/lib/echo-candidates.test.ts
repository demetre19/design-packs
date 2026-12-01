import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BRAND_COLOR,
  ECHO_CANDIDATES,
  filterEchoCandidates,
  formatSelectionSummary,
  getCandidateById,
} from './echo-candidates';

test('defines exactly 6 distinct Echo candidates with valid metadata', () => {
  assert.equal(ECHO_CANDIDATES.length, 6);
  assert.equal(BRAND_COLOR, '#166F64');

  const ids = new Set(ECHO_CANDIDATES.map((c) => c.id));
  const numbers = new Set(ECHO_CANDIDATES.map((c) => c.number));
  assert.equal(ids.size, 6);
  assert.equal(numbers.size, 6);

  for (const candidate of ECHO_CANDIDATES) {
    assert.ok(candidate.name.trim().length > 0);
    assert.ok(candidate.description.trim().length > 20);
    assert.ok(candidate.where.trim().length > 10);
    assert.ok(candidate.hover.trim().length > 15);
    assert.ok(candidate.durationMs >= 150 && candidate.durationMs <= 300);
  }
});

test('includes at least one literal direction and one wild card candidate', () => {
  const literal = filterEchoCandidates(ECHO_CANDIDATES, 'literal');
  const wildcard = filterEchoCandidates(ECHO_CANDIDATES, 'wildcard');
  assert.ok(literal.length >= 1);
  assert.ok(wildcard.length >= 1);
  assert.equal(filterEchoCandidates(ECHO_CANDIDATES, 'all').length, 6);
});

test('resolves candidate lookup and selection summary cleanly', () => {
  assert.equal(getCandidateById(ECHO_CANDIDATES, null), null);
  const picked = getCandidateById(ECHO_CANDIDATES, 'eucalyptus-vapor');
  assert.ok(picked);
  assert.equal(picked.number, '03');

  const emptySummary = formatSelectionSummary(null);
  assert.match(emptySummary, /01–06/);

  const pickedSummary = formatSelectionSummary(picked);
  assert.match(pickedSummary, /03 · The Eucalyptus Vapor/);
  assert.match(pickedSummary, /200ms/);
});
