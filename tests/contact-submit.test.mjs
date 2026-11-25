import test from 'node:test';
import assert from 'node:assert/strict';

process.env.CONTEXT = 'test';
process.env.ZUOPS_CONTACT_WEBHOOK_URL = 'https://hooks.example.test/contact-secret';
process.env.ZUOPS_CONTACT_WEBHOOK_TOKEN = 'test-contact-token';
// A hidden-profit webhook is present on purpose: the contact handler must never
// touch it, because contact inquiries are a separate pipeline.
process.env.ZUOPS_HIDDEN_PROFIT_WEBHOOK_URL = 'https://hooks.example.test/hidden-profit-secret';
process.env.ZUOPS_HIDDEN_PROFIT_WEBHOOK_TOKEN = 'test-token-secret';

const { handler, buildPayload } = await import('../netlify/functions/contact-submit.mjs?test=1');

const baseInput = {
  name: 'QA Contact',
  email: 'QA+Contact@Example.com',
  phone: '(312) 555-0100',
  industry: 'hvac',
  monthlyRevenue: '25k-50k',
  message: 'We miss calls after hours and want to know what it is costing us.',
  smsConsent: true,
  smsConsentText: 'Synthetic consent text for test.',
  attribution: { utm_source: 'verification', utm_medium: 'synthetic', page: '/contact' },
};

const event = (body = baseInput, overrides = {}) => ({
  httpMethod: 'POST',
  body: typeof body === 'string' ? body : JSON.stringify(body),
  ...overrides,
});

const responseBody = (response) => JSON.parse(response.body);

function mockFetch(status = 202, body = '{}') {
  const calls = [];
  globalThis.fetch = async (...args) => {
    calls.push(args);
    return new Response(body, { status, headers: { 'Content-Type': 'application/json' } });
  };
  return calls;
}

test('rejects non-POST requests', async () => {
  const response = await handler(event(baseInput, { httpMethod: 'GET' }));
  assert.equal(response.statusCode, 405);
});

test('rejects invalid JSON', async () => {
  const response = await handler(event('{not json', {}));
  assert.equal(response.statusCode, 400);
});

test('requires a usable name, email, phone, industry and message', async () => {
  const cases = [
    [{ ...baseInput, name: 'A' }, 'name'],
    [{ ...baseInput, email: 'not-an-email' }, 'email'],
    [{ ...baseInput, phone: '123' }, 'phone'],
    [{ ...baseInput, industry: 'spaceships' }, 'industry'],
    [{ ...baseInput, message: 'hi' }, 'message'],
  ];
  for (const [input, label] of cases) {
    const response = await handler(event(input));
    assert.equal(response.statusCode, 400, `${label} should be rejected`);
  }
});

test('rejects an off-list revenue band but accepts a missing one', async () => {
  const bad = await handler(event({ ...baseInput, monthlyRevenue: 'a lot' }));
  assert.equal(bad.statusCode, 400);
  mockFetch();
  const missing = await handler(event({ ...baseInput, monthlyRevenue: '' }));
  assert.equal(missing.statusCode, 200);
});

test('delivers to the contact webhook only, never the hidden-profit one', async () => {
  const calls = mockFetch(202);
  const response = await handler(event());
  assert.equal(response.statusCode, 200);
  assert.equal(responseBody(response).ok, true);
  assert.equal(calls.length, 1);
  const [url, init] = calls[0];
  assert.equal(url, process.env.ZUOPS_CONTACT_WEBHOOK_URL);
  assert.equal(init.method, 'POST');
  assert.equal(init.headers.Authorization, `Bearer ${process.env.ZUOPS_CONTACT_WEBHOOK_TOKEN}`);
  assert.ok(!String(url).includes('hidden-profit'));
});

test('payload is marked as a separate, unscored contact pipeline', async () => {
  const calls = mockFetch(202);
  const response = await handler(event());
  const sent = JSON.parse(calls[0][1].body);
  assert.equal(sent.kind, 'contact_inquiry');
  assert.equal(sent.pipeline, 'contact_inquiries');
  assert.equal(sent.submission_version, 'contact-v1');
  assert.equal(sent.diagnostics.scored, false);
  assert.equal(sent.diagnostics.qualification_tier, null);
  assert.equal(sent.contact.email, 'qa+contact@example.com');
  assert.equal(sent.contact.first_name, 'QA');
  assert.equal(sent.contact.last_name, 'Contact');
  assert.equal(sent.contact.phone, '+13125550100');
  assert.equal(sent.business.industry, 'hvac');
  assert.equal(sent.contact.sms_consent, true);
  assert.ok(sent.contact.sms_consent_timestamp);
  assert.ok(responseBody(response).submissionId);
});

test('does not store consent text or timestamp when consent is withheld', async () => {
  const calls = mockFetch(202);
  await handler(event({ ...baseInput, smsConsent: false }));
  const sent = JSON.parse(calls[0][1].body);
  assert.equal(sent.contact.sms_consent, false);
  assert.equal(sent.contact.sms_consent_text, '');
  assert.equal(sent.contact.sms_consent_timestamp, '');
});

test('honeypot submissions are absorbed without delivery', async () => {
  const calls = mockFetch(202);
  const response = await handler(event({ ...baseInput, companyWebsite: 'https://spam.example' }));
  assert.equal(response.statusCode, 200);
  assert.equal(responseBody(response).mode, 'filtered');
  assert.equal(calls.length, 0);
});

test('truncates an oversized message instead of forwarding it whole', () => {
  const built = buildPayload({ ...baseInput, message: 'x'.repeat(9000) });
  assert.equal(built.payload.message.length, 4000);
});

test('returns 502 when the provider fails', async () => {
  mockFetch(500, 'provider error');
  const response = await handler(event());
  assert.equal(response.statusCode, 502);
});

test('returns 502 when the provider times out', async () => {
  globalThis.fetch = async () => {
    throw Object.assign(new Error('timed out'), { name: 'TimeoutError' });
  };
  const response = await handler(event(), { timeoutMs: 5 });
  assert.equal(response.statusCode, 502);
});

test('falls back to local-mock when no contact webhook is configured in dev', async () => {
  const savedUrl = process.env.ZUOPS_CONTACT_WEBHOOK_URL;
  const savedContext = process.env.CONTEXT;
  delete process.env.ZUOPS_CONTACT_WEBHOOK_URL;
  process.env.CONTEXT = 'dev';
  try {
    const response = await handler(event());
    assert.equal(response.statusCode, 200);
    assert.equal(responseBody(response).mode, 'local-mock');
  } finally {
    process.env.ZUOPS_CONTACT_WEBHOOK_URL = savedUrl;
    process.env.CONTEXT = savedContext;
  }
});

test('refuses to fail silently in production when the webhook is missing', async () => {
  const savedUrl = process.env.ZUOPS_CONTACT_WEBHOOK_URL;
  const savedContext = process.env.CONTEXT;
  delete process.env.ZUOPS_CONTACT_WEBHOOK_URL;
  process.env.CONTEXT = 'production';
  try {
    const response = await handler(event());
    assert.equal(response.statusCode, 503);
    assert.match(responseBody(response).error, /support@lillianmgmt\.com/);
  } finally {
    process.env.ZUOPS_CONTACT_WEBHOOK_URL = savedUrl;
    process.env.CONTEXT = savedContext;
  }
});

test('exposes flat payload mirrors the Votel webhook trigger can read', async () => {
  const calls = mockFetch(202);
  await handler(event());
  const sent = JSON.parse(calls[0][1].body);
  // {{trigger.payload.<key>}} resolves one level deep only, so these must be
  // top-level scalars, not nested under contact/business/attribution.
  assert.equal(sent.first_name, 'QA');
  assert.equal(sent.last_name, 'Contact');
  assert.equal(sent.email, 'qa+contact@example.com');
  assert.equal(sent.phone, '+13125550100');
  assert.equal(sent.industry, 'hvac');
  assert.equal(sent.monthly_revenue, '25k-50k');
  assert.equal(sent.page, '/contact');
  assert.equal(sent.sms_consent, true);
  assert.match(sent.message, /miss calls after hours/);
});

test('never logs the webhook URL or token', async () => {
  mockFetch(500, 'provider error');
  const messages = [];
  const originalError = console.error;
  console.error = (...args) => messages.push(args.join(' '));
  try {
    await handler(event());
  } finally {
    console.error = originalError;
  }
  const logged = messages.join('\n');
  assert.ok(!logged.includes(process.env.ZUOPS_CONTACT_WEBHOOK_URL));
  assert.ok(!logged.includes(process.env.ZUOPS_CONTACT_WEBHOOK_TOKEN));
});
