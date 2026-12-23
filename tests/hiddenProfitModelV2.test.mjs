// S12 guards — the live questionnaire, the scoring maps that read it, and the
// hidden-profit model that prices it. The defect these tests exist for: a model
// keyed to a vocabulary the quiz no longer emits, so every respondent received
// the same $10,000–$25,000 and the same mission.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { UNIVERSAL_QUESTIONS, RECOVERY_QUESTIONS, FREEDOM_QUESTIONS } from '../src/lib/assessmentQuestions.ts';
import { calculateGoalScore } from '../src/lib/goalAssessmentScoring.ts';
import { calculateHiddenProfitEstimateV2, primaryLeverRange, missionForLever, withArchivedEstimate, MODEL_VERSION } from '../src/lib/hiddenProfitModelV2.ts';
import { capacityConfirmedFromAnswer, UNIVERSAL_QUESTIONS as UQ } from '../src/lib/assessmentQuestions.ts';

function answersFrom(pick) {
  const out = {};
  for (const q of [...UNIVERSAL_QUESTIONS, ...RECOVERY_QUESTIONS]) out[q.field] = pick(q);
  return out;
}
const best = (q) => q.options[0];
const worst = (q) => q.options[q.options.length - 1];

const RECOVERY_GOOD = answersFrom(best);
const RECOVERY_BAD = answersFrom(worst);

test('recovery score reaches both ends of 0–100 on the live options', () => {
  const good = calculateGoalScore(RECOVERY_GOOD, 'recover_hidden_profits');
  const bad = calculateGoalScore(RECOVERY_BAD, 'recover_hidden_profits');
  assert.equal(good.score, 0, 'all-best answers must score 0 (no recoverable gap)');
  assert.equal(bad.score, 100, 'all-worst answers must score 100, not 60 — a mismatch means an option string is unmapped');
  assert.equal(good.answeredWeight, 100);
  assert.equal(bad.answeredWeight, 100);
  assert.notEqual(good.recommendedMission, bad.recommendedMission);
});

test('freedom score reaches both ends on its own live options', () => {
  const good = {}; const bad = {};
  for (const q of [...UNIVERSAL_QUESTIONS, ...FREEDOM_QUESTIONS]) { good[q.field] = q.options[0]; bad[q.field] = q.options[q.options.length - 1]; }
  assert.equal(calculateGoalScore(good, 'business_freedom').score, 100);
  assert.equal(calculateGoalScore(bad, 'business_freedom').score, 0);
});

test('estimate differs per respondent — the constant is gone', () => {
  const good = calculateHiddenProfitEstimateV2(RECOVERY_GOOD);
  const bad = calculateHiddenProfitEstimateV2(RECOVERY_BAD);
  assert.equal(good.modeled, true);
  assert.equal(bad.modeled, true);
  assert.notEqual(good.annualHigh, bad.annualHigh);
  assert.ok(good.annualHigh > 0 && bad.annualHigh > 0);
  // The old model returned exactly 10,000–25,000 for every respondent.
  assert.notDeepEqual([good.annualLow, good.annualHigh], [10000, 25000]);
  assert.notDeepEqual([bad.annualLow, bad.annualHigh], [10000, 25000]);
});

test('headline lever is the largest modelled one', () => {
  const est = calculateHiddenProfitEstimateV2(RECOVERY_BAD);
  const head = primaryLeverRange(est);
  assert.ok(head);
  assert.equal(head.title, est.breakdown[0].title);
  assert.ok(head.high <= est.annualHigh);
});

test('a well-run business models less than a failing one of the same size', () => {
  const base = { industry: 'HVAC', annualRevenue: '$1M–$3M' };
  const good = calculateHiddenProfitEstimateV2({ ...base, missedCallsPercent: '< 10%', estimateFollowUp: 'Documented follow-up sequence', pastCustomerOutreach: 'Regular campaigns' });
  const bad = calculateHiddenProfitEstimateV2({ ...base, missedCallsPercent: '60%+', estimateFollowUp: 'No follow-up', pastCustomerOutreach: 'Mostly wait for return' });
  assert.ok(bad.annualHigh > good.annualHigh * 2, `expected failing > 2x well-run, got ${good.annualHigh} vs ${bad.annualHigh}`);
});

test('no usable customer list removes the reactivation lever instead of zeroing it quietly', () => {
  const est = calculateHiddenProfitEstimateV2({ industry: 'Roofing', annualRevenue: '$3M–$5M', missedCallsPercent: '< 10%', pastCustomerOutreach: 'No usable customer list' });
  assert.equal(est.modeled, true, 'the missed-call lever is still modellable');
  assert.ok(!est.breakdown.some((b) => b.id === 'past_customers'));
  assert.ok(est.unmodelled.some((u) => u.includes('no usable list')));
});

test('with nothing modellable the result is explicitly not modelled', () => {
  const est = calculateHiddenProfitEstimateV2({ industry: 'Roofing', annualRevenue: '$3M–$5M', pastCustomerOutreach: 'No usable customer list' });
  assert.equal(est.modeled, false);
  assert.equal(est.annualHigh, 0);
});

test('an unmapped option is reported, never silently scored as zero', () => {
  // The legacy vocabulary the old estimator was keyed to.
  const est = calculateHiddenProfitEstimateV2({ industry: 'HVAC', annualRevenue: '$1M–$3M', estimateFollowUp: 'No real process' });
  assert.ok(!est.breakdown.some((b) => b.id === 'unsold_estimates'));
  assert.ok(est.unmodelled.includes('estimate follow-up'));
});

test('missing revenue or industry returns an explicit "not modelled" state', () => {
  const none = calculateHiddenProfitEstimateV2({ missedCallsPercent: '25–40%' });
  assert.equal(none.modeled, false);
  assert.equal(none.annualLow, 0);
  assert.equal(none.annualHigh, 0);
  assert.equal(none.breakdown.length, 0);
  assert.match(none.confidenceLabel, /Not modelled/);
  assert.equal(none.modelVersion, MODEL_VERSION);
});

test('every live option of every modelled question resolves to a number', () => {
  const fields = ['missedCallsPercent', 'estimateFollowUp', 'pastCustomerOutreach'];
  const all = [...RECOVERY_QUESTIONS];
  for (const field of fields) {
    const q = all.find((x) => x.field === field);
    assert.ok(q, `question ${field} missing from the live set`);
    for (const option of q.options) {
      const est = calculateHiddenProfitEstimateV2({ industry: 'HVAC', annualRevenue: '$1M–$3M', [field]: option });
      const lever = field === 'missedCallsPercent' ? 'missed_calls' : field === 'estimateFollowUp' ? 'unsold_estimates' : 'past_customers';
      const present = est.breakdown.some((b) => b.id === lever);
      const excused = est.unmodelled.length > 0 && field === 'pastCustomerOutreach' && option === 'No usable customer list';
      assert.ok(present || excused, `${field}="${option}" was neither modelled nor explicitly excused`);
    }
  }
});

test('model is priced in gross profit, below the revenue it derives from', () => {
  const est = calculateHiddenProfitEstimateV2({ industry: 'HVAC', annualRevenue: '$1M–$3M', missedCallsPercent: '60%+', estimateFollowUp: 'No follow-up', pastCustomerOutreach: 'Mostly wait for return' });
  // Worst realistic answers on a $2M band must stay a fraction of revenue, not most of it.
  assert.ok(est.annualHigh < 2000000 * 0.5, `modelled ${est.annualHigh} is too large a share of a $2M business`);
  assert.ok(est.annualHigh > 0);
});

test('A2P: no customer-facing model copy contains the word "lead"', () => {
  const est = calculateHiddenProfitEstimateV2(RECOVERY_BAD);
  const strings = [MODEL_VERSION, ...est.breakdown.flatMap((b) => [b.title, b.detail]), ...est.inputsUsed, ...est.unmodelled];
  const offenders = strings.filter((s) => /\blead\b/i.test(s));
  assert.deepEqual(offenders, []);
});

test('mission follows the lever carrying the most modeled profit', () => {
  const missed = calculateHiddenProfitEstimateV2({ industry: 'Plumbing', annualRevenue: '$1M–$3M', missedCallsPercent: '60%+', estimateFollowUp: 'Documented follow-up sequence' });
  assert.equal(missed.primaryLeverId, 'missed_calls');
  assert.equal(missionForLever(missed, 'fallback'), 'Missed-call and response recovery');

  const followUp = calculateHiddenProfitEstimateV2({ industry: 'Plumbing', annualRevenue: '$1M–$3M', missedCallsPercent: '< 10%', estimateFollowUp: 'No follow-up', pastCustomerOutreach: 'No usable customer list' });
  assert.equal(followUp.primaryLeverId, 'unsold_estimates');
  assert.equal(missionForLever(followUp, 'fallback'), 'Estimate follow-up and customer reactivation');
});

test('unmodelled results keep the score-authored mission', () => {
  const none = calculateHiddenProfitEstimateV2({ industry: 'Plumbing' });
  assert.equal(none.modeled, false);
  assert.equal(missionForLever(none, 'Estimate follow-up and customer reactivation'), 'Estimate follow-up and customer reactivation');
});

test('report never shows a mission that contradicts the headline lever', () => {
  // The combination that exposed it: acquisition marginally weakest but the
  // missed-call lever carrying most of the money.
  const answers = {
    industry: 'Plumbing', annualRevenue: '$1M–$3M', missedCallsPercent: '25–40%', responseSpeed: 'Same day',
    estimateFollowUp: 'Inconsistent', pastCustomerOutreach: 'Manual outreach',
    websiteConversionPath: 'Call or send a basic message', afterHoursHandling: 'Customers can leave a message',
    opportunityVisibility: 'We mainly track completed jobs',
  };
  const est = calculateHiddenProfitEstimateV2(answers);
  const head = primaryLeverRange(est);
  const mission = missionForLever(est, 'score-derived');
  assert.equal(head.title, 'Calls that never became a job');
  assert.match(mission, /Missed-call/);
});

test('capacity is asked, not assumed', () => {
  const q = UQ.find((x) => x.field === 'capacityNextMonth');
  assert.ok(q, 'the capacity question must exist for the combined package to be reachable');
  assert.ok(q.options.length >= 4);
  assert.equal(capacityConfirmedFromAnswer('Yes, comfortably'), true);
  assert.equal(capacityConfirmedFromAnswer('Yes, with some juggling'), true);
  assert.equal(capacityConfirmedFromAnswer('Barely - we are near capacity'), false);
  assert.equal(capacityConfirmedFromAnswer('No - we are at capacity'), false);
  assert.equal(capacityConfirmedFromAnswer('Not sure'), undefined);
  assert.equal(capacityConfirmedFromAnswer(undefined), undefined);
});

test('an archived estimate beats a recomputation', () => {
  const recomputed = calculateHiddenProfitEstimateV2({ industry: 'HVAC', annualRevenue: '$5M–$10M', missedCallsPercent: '< 10%' });
  const archived = { low: 12000, high: 19000, label: 'Archived at submission', model: 'hidden-profit-model-v2', breakdown: [{ id: 'missed_calls', title: 'Calls that never became a job', amountLow: 12000, amountHigh: 19000, detail: 'archived' }] };
  const served = withArchivedEstimate(recomputed, archived);
  assert.equal(served.annualLow, 12000);
  assert.equal(served.annualHigh, 19000);
  assert.equal(served.confidenceLabel, 'Archived at submission');
  assert.equal(served.primaryLeverId, 'missed_calls');
  assert.equal(served.modeled, true);
  // The inputs still come from the stored answers, so the "inputs you gave us" block stays truthful.
  assert.ok(served.inputsUsed.length > 0);
});

test('records that predate archiving still render by recomputation', () => {
  const recomputed = calculateHiddenProfitEstimateV2({ industry: 'HVAC', annualRevenue: '$1M–$3M', missedCallsPercent: '10–25%' });
  assert.deepEqual(withArchivedEstimate(recomputed, null), recomputed);
  assert.deepEqual(withArchivedEstimate(recomputed, undefined), recomputed);
  assert.deepEqual(withArchivedEstimate(recomputed, {}), recomputed);
});

test('an archived zero is honoured, not replaced by a fresh number', () => {
  const recomputed = calculateHiddenProfitEstimateV2({ industry: 'HVAC', annualRevenue: '$1M–$3M', missedCallsPercent: '10–25%' });
  const served = withArchivedEstimate(recomputed, { low: 0, high: 0, label: 'Not modelled on the Business Freedom path', model: 'v2', breakdown: [] });
  assert.equal(served.modeled, false);
  assert.equal(served.annualHigh, 0);
});
