import test from 'node:test';
import assert from 'node:assert/strict';

process.env.VOTEL_HIDDEN_PROFIT_WEBHOOK_URL = 'https://hooks.example.test/hidden-profit-secret';
process.env.VOTEL_HIDDEN_PROFIT_WEBHOOK_TOKEN = 'test-token-secret';

const { handler } = await import('../netlify/functions/audit-submit.mjs?test=1');

const baseInput = {
  submissionVersion: 'hidden-profit-v1',
  leadCapture: {
    firstName: 'QA',
    lastName: 'Hidden Profit',
    companyName: 'Synthetic HVAC Test',
    email: 'QA+HiddenProfit@Example.com',
    phone: '(312) 555-0100',
    website: 'https://example.com',
  },
  answers: {
    industry: 'HVAC',
    revenueRange: '$1M – $3M',
    missedCallsPercent: '25–40%',
    toolsUsed: ['Jobber'],
  },
  scores: { aiReadiness: 62, exitReadiness: 48 },
  hiddenProfitEstimate: { annualLow: 50000, annualHigh: 120000 },
  primaryLeak: { id: 'missed-calls', title: 'Missed calls' },
  recommendedMission: { id: 'ai-reception', label: 'AI Reception' },
  attribution: { utm_source: 'verification', utm_medium: 'synthetic', utm_campaign: 'hidden-profit-v1' },
  consent: { resultsEmail: true, sms: false, call: false },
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
  const response = await handler(event('{'));
  assert.equal(response.statusCode, 400);
});

test('rejects missing required contact fields', async () => {
  const response = await handler(event({ ...baseInput, leadCapture: { email: 'qa@example.com' } }));
  assert.equal(response.statusCode, 400);
});

test('rejects malformed email', async () => {
  const response = await handler(event({ ...baseInput, leadCapture: { ...baseInput.leadCapture, email: 'not-an-email' } }));
  assert.equal(response.statusCode, 400);
});

test('normalizes a US phone and maps assessment fields', async () => {
  const calls = mockFetch();
  const response = await handler(event());
  assert.equal(response.statusCode, 200);
  assert.equal(calls.length, 1);
  const payload = JSON.parse(calls[0][1].body);
  assert.equal(payload.phone, '+13125550100');
  assert.equal(payload.email, 'qa+hiddenprofit@example.com');
  assert.equal(payload.industry, 'HVAC');
  assert.equal(payload.revenue_range, '$1M – $3M');
  assert.equal(payload.ai_readiness_score, 62);
  assert.equal(payload.exit_readiness_score, 48);
  assert.equal(payload.hidden_profit_estimate_low, 50000);
  assert.equal(payload.hidden_profit_estimate_high, 120000);
  assert.equal(payload.primary_leak, 'Missed calls');
  assert.equal(payload.recommended_mission, 'AI Reception');
});

test('rejects an invalid phone instead of inventing E.164', async () => {
  const response = await handler(event({ ...baseInput, leadCapture: { ...baseInput.leadCapture, phone: '123' } }));
  assert.equal(response.statusCode, 400);
});

test('bounds strings and answer payload size', async () => {
  const tooLarge = { ...baseInput, answers: { huge: 'x'.repeat(20000) } };
  const response = await handler(event(tooLarge));
  assert.equal(response.statusCode, 400);
});

test('rejects invalid or non-finite score values', async () => {
  const response = await handler(event({ ...baseInput, scores: { aiReadiness: 'Infinity', exitReadiness: 48 } }));
  assert.equal(response.statusCode, 400);
});

test('generates a deterministic SHA-256 submission id', async () => {
  const calls = mockFetch();
  await handler(event());
  await handler(event());
  const first = JSON.parse(calls[0][1].body).submission_id;
  const second = JSON.parse(calls[1][1].body).submission_id;
  assert.match(first, /^[a-f0-9]{64}$/);
  assert.equal(first, second);
});

test('includes attribution, explicit consent, and payload version', async () => {
  const calls = mockFetch();
  await handler(event());
  const payload = JSON.parse(calls[0][1].body);
  assert.equal(payload.event_type, 'hidden_profit_checkup.completed');
  assert.equal(payload.submission_version, 'hidden-profit-v1');
  assert.equal(payload.source, 'lillianmgmt.com/hidden-profit');
  assert.equal(payload.utm_source, 'verification');
  assert.equal(payload.utm_medium, 'synthetic');
  assert.equal(payload.utm_campaign, 'hidden-profit-v1');
  assert.equal(payload.consent_results_email, true);
  assert.equal(payload.consent_sms, false);
  assert.equal(payload.consent_call, false);
});

test('sends the optional token only in an authorization header', async () => {
  const calls = mockFetch();
  await handler(event());
  assert.equal(calls[0][1].headers.Authorization, 'Bearer test-token-secret');
  assert.ok(!calls[0][1].body.includes('test-token-secret'));
});

test('returns 502 when Votel returns non-2xx', async () => {
  mockFetch(500, 'provider error');
  const response = await handler(event());
  assert.equal(response.statusCode, 502);
  assert.deepEqual(responseBody(response), { error: 'We could not save your assessment yet. Please try again.' });
});

test('times out safely', async () => {
  globalThis.fetch = async (_url, options) => {
    await new Promise((resolve, reject) => {
      const keepAlive = setTimeout(resolve, 100);
      options.signal.addEventListener('abort', () => {
        clearTimeout(keepAlive);
        reject(options.signal.reason);
      }, { once: true });
    });
  };
  const response = await handler(event(), { timeoutMs: 5 });
  assert.equal(response.statusCode, 502);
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
  assert.ok(!logged.includes(process.env.VOTEL_HIDDEN_PROFIT_WEBHOOK_URL));
  assert.ok(!logged.includes(process.env.VOTEL_HIDDEN_PROFIT_WEBHOOK_TOKEN));
});
