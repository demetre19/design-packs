import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BRAND_ACCENT,
  ECHO_CANDIDATES,
  filterEchoCandidates,
  formatPickReplyPrompt,
  getEchoById,
} from './echoes';

test('defines six distinct Echo candidates numbered 01 to 06', () => {
  assert.equal(ECHO_CANDIDATES.length, 6);
  const numbers = ECHO_CANDIDATES.map((c) => c.number);
  assert.deepEqual(numbers, ['01', '02', '03', '04', '05', '06']);

  const ids = new Set(ECHO_CANDIDATES.map((c) => c.id));
  assert.equal(ids.size, 6);
});

test('keeps candidates 01, 02, and 04 while providing three new soft-curved concepts', () => {
  const keptIds = filterEchoCandidates(ECHO_CANDIDATES, 'kept').map((c) => c.id);
  const newIds = filterEchoCandidates(ECHO_CANDIDATES, 'new').map((c) => c.id);

  assert.deepEqual(keptIds, [
    'breath-of-clearance',
    'microfibre-sweep',
    'eucalyptus-droplet',
  ]);
  assert.deepEqual(newIds, [
    'microfibre-fold',
    'canopy-arch',
    'whistle-curve',
  ]);
});

test('all motion durations stay crisp and responsive (160ms–300ms)', () => {
  for (const candidate of ECHO_CANDIDATES) {
    assert.ok(
      candidate.durationMs >= 160 && candidate.durationMs <= 300,
      `${candidate.name} duration ${candidate.durationMs}ms outside budget`
    );
  }
});

test('getEchoById and formatPickReplyPrompt handle empty and active selections', () => {
  assert.equal(BRAND_ACCENT, '#166F64');
  assert.equal(getEchoById(ECHO_CANDIDATES, null), null);
  assert.equal(getEchoById(ECHO_CANDIDATES, 'non-existent'), null);

  const pick = getEchoById(ECHO_CANDIDATES, 'microfibre-fold');
  assert.ok(pick);
  assert.equal(pick.number, '03');
  assert.match(formatPickReplyPrompt(pick), /03\. The Microfibre Fold/);
  assert.match(formatPickReplyPrompt(null), /Reply in chat/);
});
