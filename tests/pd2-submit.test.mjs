import test from 'node:test';
import assert from 'node:assert/strict';

process.env.CONTEXT = 'test';
process.env.ZUOPS_AUDIT_WEBHOOK_URL = 'https://hooks.example.test/audit-secret';
process.env.ZUOPS_AUDIT_WEBHOOK_TOKEN = 'test-audit-token';

const { buildPayload } = await import('../netlify/functions/audit-submit.mjs?test=1');

const base = {
  submissionVersion: 'hidden-profit-v2',
  experiment_id: 'hidden_profit_quiz_v2_goal_routed',
  variant: 'goal',
  leadCapture: { firstName: 'Test', lastName: 'Owner', companyName: 'Acme HVAC', email: 'owner@example.test', phone: '3125550100', website: '' },
  answers: { industry: 'HVAC', annualRevenue: '$1M-$3M' },
  assessment_goal: 'recover_hidden_profits',
  score_type: 'Hidden Profit Recovery Score',
  scores: { primaryScore: 65, recoveryScore: 65, scoreType: 'Hidden Profit Recovery Score' },
  hiddenProfitEstimate: { annualLow: 12000, annualHigh: 48000 },
  consent: { resultsEmail: true },
  pd2: {
    scores: { acquisition: { score: 41, band: 'significant leak' }, conversion: { score: 50, band: 'needs work' }, monetization: { score: 83, band: 'healthy' } },
    overall: 58,
    primaryWeakness: 'acquisition',
    scoringVersion: 'pd2-scoring-v2',
  },
  recommendation: { primary: 'magnet', version: 'pd2-recommendation-v2', confidence: 'high', nextAction: 'book_strategy_session' },
};


test('pd2 block passes into the zuops payload', () => {
  const { payload, error } = buildPayload(base);
  assert.equal(error, undefined);
  assert.equal(payload.pd2_overall, 58);
  assert.equal(payload.pd2_primary_weakness, 'acquisition');
  assert.equal(payload.pd2_recommended_package, 'magnet');
  assert.equal(payload.pd2_next_action, 'book_strategy_session');
  assert.ok(payload.pd2_scores.includes('acquisition'));
});

test('pd2 is optional — legacy goal submissions still work', () => {
  const clone = { ...base };
  delete clone.pd2;
  delete clone.recommendation;
  const { payload, error } = buildPayload(clone);
  assert.equal(error, undefined);
  assert.equal(payload.pd2_overall, null);
  // Empty was the defect: the CRM wrote its own token into the field when the
  // value was blank. "none" says the same thing without printing template syntax
  // into a record a person reads.
  assert.equal(payload.pd2_recommended_package, 'none');
  assert.equal(payload.pd2_next_action, 'manual_review');
});

test('A2P: no pd2 persisted field contains "lead"', () => {
  const { payload } = buildPayload(base);
  const offenders = Object.entries(payload).filter(([k, v]) => k.startsWith('pd2') && typeof v === 'string' && /\blead\b/i.test(v));
  assert.deepEqual(offenders, []);
});
