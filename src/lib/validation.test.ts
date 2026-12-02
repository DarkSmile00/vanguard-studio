import test from 'node:test';
import assert from 'node:assert/strict';
import { generateBriefReference, validateInquiryForm } from './validation';

test('validateInquiryForm flags missing or invalid fields', () => {
  const result = validateInquiryForm({
    name: 'A',
    email: 'not-an-email',
    company: '',
    retainer: '',
    brief: 'Short',
  });

  assert.equal(result.valid, false);
  assert.ok(result.errors.name);
  assert.ok(result.errors.email);
  assert.ok(result.errors.company);
  assert.ok(result.errors.retainer);
  assert.ok(result.errors.brief);
});

test('validateInquiryForm passes valid project brief', () => {
  const result = validateInquiryForm({
    name: 'Elena Vance',
    email: 'elena@solstice-arch.com',
    company: 'Solstice Architecture',
    retainer: 'Flagship Platform ($6,500 · 4 Weeks)',
    brief: 'Launching a global architectural monograph and spatial portfolio in Q1.',
  });

  assert.equal(result.valid, true);
  assert.deepEqual(result.errors, {});
});

test('generateBriefReference formats deterministic uppercase studio reference', () => {
  assert.equal(generateBriefReference('Solstice Architecture', 1700001234), 'VGD-SOL-1234');
  assert.equal(generateBriefReference('A!', 1700000042), 'VGD-AVV-0042');
});
