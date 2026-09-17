import test from 'node:test';
import assert from 'node:assert/strict';
import { extractEmail } from '../netlify/functions/appointment-assessment-lookup.mjs';

test('extractEmail accepts a top-level email', () => {
  assert.equal(extractEmail({ email: ' Test@Example.COM ' }), 'test@example.com');
});

test('extractEmail accepts Votel key/value data arrays', () => {
  assert.equal(
    extractEmail({ data: [{ key: 'email', value: 'booking@example.com' }] }),
    'booking@example.com',
  );
});

test('extractEmail accepts nested Votel contact payloads', () => {
  assert.equal(
    extractEmail({ payload: { contact: { contactEmail: 'nested@example.com' } } }),
    'nested@example.com',
  );
});

test('extractEmail rejects payloads without an email', () => {
  assert.equal(extractEmail({ data: [{ key: 'first_name', value: 'Synthetic' }] }), '');
});
