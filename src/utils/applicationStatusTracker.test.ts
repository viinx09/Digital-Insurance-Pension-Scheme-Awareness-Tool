import assert from 'node:assert/strict';
import test from 'node:test';
import {
  lookupApplicationStatus,
  normalizeReferenceNumber,
  SAMPLE_REFERENCE_OPTIONS,
} from './applicationStatusTracker';

test('normalizeReferenceNumber trims whitespace and uppercases input', () => {
  assert.equal(normalizeReferenceNumber('  apy-2026-481920  '), 'APY-2026-481920');
});

test('lookupApplicationStatus rejects empty or malformed reference numbers', () => {
  const emptyRes = lookupApplicationStatus('   ');
  assert.equal(emptyRes.ok, false);

  const shortRes = lookupApplicationStatus('AB1');
  assert.equal(shortRes.ok, false);

  const badCharRes = lookupApplicationStatus('APY@2026!');
  assert.equal(badCharRes.ok, false);
});

test('lookupApplicationStatus returns curated records for sample reference numbers', () => {
  for (const sample of SAMPLE_REFERENCE_OPTIONS) {
    const res = lookupApplicationStatus(sample.referenceNumber.toLowerCase());
    assert.equal(res.ok, true);
    if (res.ok) {
      assert.equal(res.record.referenceNumber, sample.referenceNumber);
      assert.equal(res.record.isExactSample, true);
      assert.equal(res.record.stages.length, 4);
    }
  }
});

test('lookupApplicationStatus deterministically resolves valid custom reference numbers', () => {
  const first = lookupApplicationStatus('nps-2026-554433');
  const second = lookupApplicationStatus('NPS-2026-554433');
  assert.equal(first.ok, true);
  assert.equal(second.ok, true);
  if (first.ok && second.ok) {
    assert.equal(first.record.referenceNumber, 'NPS-2026-554433');
    assert.equal(first.record.schemeShortName, 'NPS');
    assert.equal(first.record.currentStatusLabel, second.record.currentStatusLabel);
    assert.equal(first.record.isExactSample, false);
    assert.equal(first.record.stages.length, 4);
  }
});
