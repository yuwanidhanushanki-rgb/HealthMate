import test from 'node:test';
import assert from 'node:assert/strict';
import { getTodayString } from '../src/utils/dateUtils.js';
import { validateRecord } from '../src/utils/validation.js';

function validRecord(overrides = {}) {
  return {
    date: getTodayString(),
    steps: '7850',
    calories: '420',
    water: '2000',
    ...overrides,
  };
}

test('accepts a valid record with zero values', () => {
  assert.deepEqual(
    validateRecord(validRecord({ steps: '0', calories: '0', water: '0' })),
    {}
  );
});

test('rejects impossible and malformed dates', () => {
  for (const date of ['2026-02-29', '2026-04-31', '2026-2-03', 'not-a-date']) {
    assert.equal(validateRecord(validRecord({ date })).date, 'Please choose a valid date');
  }
});

test('accepts a real leap day', () => {
  assert.equal(validateRecord(validRecord({ date: '2024-02-29' })).date, undefined);
});

test('rejects dates after today', () => {
  assert.equal(
    validateRecord(validRecord({ date: '9999-12-31' })).date,
    'Date cannot be in the future'
  );
});

test('rejects missing, fractional, negative, and over-limit measurements', () => {
  assert.ok(validateRecord(validRecord({ steps: '' })).steps);
  assert.ok(validateRecord(validRecord({ steps: '1.5' })).steps);
  assert.ok(validateRecord(validRecord({ calories: '-1' })).calories);
  assert.ok(validateRecord(validRecord({ water: '10001' })).water);
});
