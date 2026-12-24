import test from 'node:test';
import assert from 'node:assert/strict';

process.env.CONTEXT = 'test';
process.env.ZUOPS_HIDDEN_PROFIT_WEBHOOK_URL = 'https://hooks.example.test/hidden-profit-secret';
process.env.ZUOPS_HIDDEN_PROFIT_WEBHOOK_TOKEN = 'test-token-secret';

const { handler } = await import('../netlify/functions/audit-submit.mjs?test=1');

const baseInput = {
  submissionVersion: 'hidden-profit-v1',
  experiment_id: 'hidden_profit_quiz_v1',
  variant: 'a',
  adaptive_path: '',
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
  qualification: { tier: 'B', priorityScore: 64, reasons: ['Revenue in $1M–$3M range'] },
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

test('requires valid assessment experiment metadata', async () => {
  const response = await handler(event({ ...baseInput, experiment_id: undefined }));
  assert.equal(response.statusCode, 400);
  assert.deepEqual(responseBody(response), { error: 'Assessment experiment metadata is invalid' });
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
  assert.equal(payload.experiment_id, 'hidden_profit_quiz_v1');
  assert.equal(payload.variant, 'a');
  assert.equal(payload.adaptive_path, '');
  assert.equal(payload.qualification_tier, 'B');
  assert.equal(payload.priority_score, 64);
  assert.equal(payload.source, 'lillianmgmt.com/hidden-profit');
  assert.equal(payload.utm_source, 'verification');
  assert.equal(payload.utm_medium, 'synthetic');
  assert.equal(payload.utm_campaign, 'hidden-profit-v1');
  assert.equal(payload.consent_results_email, true);
  assert.equal(payload.consent_sms, false);
  assert.equal(payload.consent_call, false);
});

test('preserves variant B metadata and separates its idempotency key', async () => {
  const calls = mockFetch();
  await handler(event());
  await handler(event({ ...baseInput, variant: 'b' }));
  const variantA = JSON.parse(calls[0][1].body);
  const variantB = JSON.parse(calls[1][1].body);
  assert.equal(variantB.experiment_id, 'hidden_profit_quiz_v1');
  assert.equal(variantB.variant, 'b');
  assert.notEqual(variantB.submission_id, variantA.submission_id);
});

test('allows Variant B to omit an unassessed exit-readiness score', async () => {
  const calls = mockFetch();
  await handler(event({ ...baseInput, variant: 'b', scores: { ...baseInput.scores, exitReadiness: null } }));
  const payload = JSON.parse(calls[0][1].body);
  assert.equal(payload.exit_readiness_score, null);
});

test('preserves the Variant B Hidden Profit Recovery Score', async () => {
  const calls = mockFetch();
  await handler(event({ ...baseInput, variant: 'b', scores: { aiReadiness: null, recoveryScore: 68, exitReadiness: null } }));
  const payload = JSON.parse(calls[0][1].body);
  assert.equal(payload.hidden_profit_recovery_score, 68);
  assert.equal(payload.ai_readiness_score, null);
});

test('accepts the goal-routed one-score submission and preserves Business Freedom metadata', async () => {
  const calls = mockFetch();
  const response = await handler(event({
    ...baseInput,
    submissionVersion: 'hidden-profit-v2',
    experiment_id: 'hidden_profit_quiz_v2_goal_routed',
    variant: 'goal',
    adaptive_path: 'business_freedom',
    answers: { ...baseInput.answers, annualRevenue: '$1M–$3M', ownerInvolvement: 'I mainly oversee managers' },
    scores: { aiReadiness: null, recoveryScore: null, exitReadiness: null, primaryScore: 54, businessFreedomScore: 54, scoreType: 'Business Freedom Score' },
  }));
  assert.equal(response.statusCode, 200);
  const payload = JSON.parse(calls[0][1].body);
  assert.equal(payload.submission_version, 'hidden-profit-v2');
  assert.equal(payload.variant, 'goal');
  assert.equal(payload.assessment_goal, 'business_freedom');
  assert.equal(payload.score_type, 'Business Freedom Score');
  assert.equal(payload.primary_score, 54);
  assert.equal(payload.business_freedom_score, 54);
  assert.equal(payload.hidden_profit_recovery_score, null);
  assert.equal(payload.exit_readiness_score, null);
});
test('sends the optional token only in an authorization header', async () => {
  const calls = mockFetch();
  await handler(event());
  assert.equal(calls[0][1].headers.Authorization, 'Bearer test-token-secret');
  assert.ok(!calls[0][1].body.includes('test-token-secret'));
});

test('returns 503 when the provider answers with an error status', async () => {
  // A received non-2xx means nothing was created, so the prospect must be told to retry.
  mockFetch(500, 'provider error');
  const response = await handler(event());
  assert.equal(response.statusCode, 503);
  assert.deepEqual(responseBody(response), { error: 'We could not save your assessment yet. Please try again.' });
});

test('uses a development-only mock when no Votel webhook is configured', async () => {
  const previousUrl = process.env.ZUOPS_HIDDEN_PROFIT_WEBHOOK_URL;
  const previousContext = process.env.CONTEXT;
  delete process.env.ZUOPS_HIDDEN_PROFIT_WEBHOOK_URL;
  process.env.CONTEXT = 'dev';
  const response = await handler(event());
  assert.equal(response.statusCode, 200);
  assert.equal(responseBody(response).mode, 'local-mock');
  if (previousUrl === undefined) delete process.env.ZUOPS_HIDDEN_PROFIT_WEBHOOK_URL;
  else process.env.ZUOPS_HIDDEN_PROFIT_WEBHOOK_URL = previousUrl;
  if (previousContext === undefined) delete process.env.CONTEXT;
  else process.env.CONTEXT = previousContext;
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
  // An expired wait is not a failed delivery: the provider already accepted the
  // request and is still working. Reporting failure here sent the prospect to
  // re-submit and duplicate themselves (S15).
  const response = await handler(event(), { timeoutMs: 5 });
  assert.equal(response.statusCode, 200);
  const body = responseBody(response);
  assert.equal(body.ok, true);
  assert.equal(body.delivery, 'pending');
  assert.ok(body.submissionId);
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
  assert.ok(!logged.includes(process.env.ZUOPS_HIDDEN_PROFIT_WEBHOOK_URL));
  assert.ok(!logged.includes(process.env.ZUOPS_HIDDEN_PROFIT_WEBHOOK_TOKEN));
});


test('dispatch path answers without waiting for the CRM', async () => {
  const calls = mockFetch(202, '{}');
  const dispatched = [];
  const response = await handler(event(), {
    dispatch: async (job) => {
      dispatched.push(job);
      return 202; // background function acknowledged
    },
  });
  assert.equal(response.statusCode, 200);
  const body = responseBody(response);
  assert.equal(body.delivery, 'queued');
  assert.ok(body.reportUrl === null || typeof body.reportUrl === 'string');
  assert.equal(dispatched.length, 1, 'the job must be handed to the background function');
  assert.equal(calls.length, 0, 'the prospect must not wait on the CRM call');
  assert.ok(dispatched[0].submission_id, 'the job carries the submission id');
  assert.equal(typeof dispatched[0].report_url, 'string');
});

test('a dispatch that throws falls back to delivering inside the request', async () => {
  const calls = mockFetch(202, '{}');
  const response = await handler(event(), {
    dispatch: async () => {
      throw new Error('background function unreachable');
    },
  });
  assert.equal(response.statusCode, 200);
  assert.equal(calls.length, 1, 'the CRM call must still happen');
  assert.notEqual(responseBody(response).delivery, 'queued');
});

test('a dispatch that is rejected falls back to delivering inside the request', async () => {
  const calls = mockFetch(202, '{}');
  const response = await handler(event(), { dispatch: async () => 500 });
  assert.equal(response.statusCode, 200);
  assert.equal(calls.length, 1);
});

test('an empty recommendation ships as "none", never as a blank the CRM prints raw', async () => {
  mockFetch(202, '{}');
  const dispatched = [];
  await handler(event({ ...baseInput, recommendation: null }), {
    dispatch: async (job) => {
      dispatched.push(job);
      return 202;
    },
  });
  assert.equal(dispatched.length, 1);
  assert.equal(dispatched[0].pd2_recommended_package, 'none');
  assert.equal(dispatched[0].pd2_next_action, 'manual_review');
  assert.equal(dispatched[0].pd2_primary_weakness, 'unknown');
});

test('the background function refuses an unsigned or forged job', async () => {
  const { handler: background } = await import('../netlify/functions/audit-deliver-background.mjs?test=1');
  const payloadJson = JSON.stringify({ submission_id: 'forged-submission' });
  const response = await background({ body: JSON.stringify({ payloadJson, sig: 'not-the-right-signature' }) });
  assert.equal(response.statusCode, 401);
});

test('the background function accepts a correctly signed job', async () => {
  const { handler: background } = await import('../netlify/functions/audit-deliver-background.mjs?test=1');
  const { signJob } = await import('../netlify/functions/lib/hiddenProfitDelivery.mjs?test=1');
  const calls = mockFetch(202, '{"runId":"run-signed"}');
  const payloadJson = JSON.stringify({ submission_id: 'signed-submission', email: 'qa@example.com' });
  const response = await background({
    body: JSON.stringify({ payloadJson, sig: signJob(payloadJson, process.env.ZUOPS_HIDDEN_PROFIT_WEBHOOK_TOKEN) }),
  });
  assert.equal(response.statusCode, 200);
  assert.equal(calls.length, 1, 'a signed job must reach the CRM');
});

test('the background function refuses a job with no payload', async () => {
  const { handler: background } = await import('../netlify/functions/audit-deliver-background.mjs?test=1');
  const response = await background({ body: JSON.stringify({ payload: {} }) });
  assert.equal(response.statusCode, 400);
});

test('dispatch works with the URL alone, as production is configured', async () => {
  const { signJob, verifyJobSignature, dispatchSecret } = await import('../netlify/functions/lib/hiddenProfitDelivery.mjs?prod-shape');
  const savedToken = process.env.ZUOPS_HIDDEN_PROFIT_WEBHOOK_TOKEN;
  delete process.env.ZUOPS_HIDDEN_PROFIT_WEBHOOK_TOKEN;
  try {
    const secret = dispatchSecret();
    assert.ok(secret, 'production has the webhook URL, so a key must exist');
    const payloadJson = JSON.stringify({ submission_id: 'url-only-key' });
    assert.equal(verifyJobSignature(payloadJson, signJob(payloadJson, secret), secret), true);
  } finally {
    process.env.ZUOPS_HIDDEN_PROFIT_WEBHOOK_TOKEN = savedToken;
  }
});
