import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BRAND_DIRECTION,
  ECHO_CANDIDATES,
  buildReplyPrompt,
  getEchoById,
} from './echoes';

test('defines six distinct Echo candidates with sequential numbering', () => {
  assert.equal(ECHO_CANDIDATES.length, 6);
  const numbers = ECHO_CANDIDATES.map((item) => item.number);
  assert.deepEqual(numbers, ['01', '02', '03', '04', '05', '06']);

  const uniqueIds = new Set(ECHO_CANDIDATES.map((item) => item.id));
  assert.equal(uniqueIds.size, 6);
});

test('every Echo specifies duration within crisp interaction range and references #166F64', () => {
  assert.equal(BRAND_DIRECTION.colorHex, '#166F64');
  for (const echo of ECHO_CANDIDATES) {
    assert.ok(echo.durationMs >= 200 && echo.durationMs <= 450, `${echo.id} duration out of range`);
    assert.ok(echo.description.includes('#166F64') || echo.hoverDescription.includes('#166F64'));
    assert.ok(echo.where.length > 10);
    assert.ok(echo.hoverDescription.includes(`${echo.durationMs}ms`));
  }
});

test('getEchoById and buildReplyPrompt handle null and valid selections', () => {
  assert.equal(getEchoById(null), undefined);
  assert.ok(buildReplyPrompt(null).includes('Reply in chat'));

  const picked = getEchoById('ninety-day-calibration');
  assert.equal(picked?.number, '04');
  assert.ok(buildReplyPrompt('ninety-day-calibration').includes('04 — The 90-Day Calibration'));
});
