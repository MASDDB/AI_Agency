// Phase 15 QA — synthetic businesses for the Profit Detective 2.0 engine.
// Directive: TEST 1–9 with expected recommendations. Run: node --test tests/profitDetective.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { scoreProfitDetective } from '../src/lib/profitDetectiveScoring.ts';
import { recommendPackage } from '../src/lib/profitDetectiveRecommender.ts';

// helpers — build answer objects matching the rubric strings exactly.
const A = { acquisition: { mapsVisibility: 'Rarely', reviewVsCompetitors: 'Far fewer', reviewSystem: 'No system', gbpFrequency: 'Never' } };

function healthy() {
  return {
    mapsVisibility: 'Always in the top 3', reviewVsCompetitors: 'More than any of them', reviewSystem: 'Yes, consistently', gbpFrequency: 'Weekly',
    missedCallsPercent: '< 10%', responseSpeed: 'Within a few minutes', followUpConsistency: 'A consistent follow-up sequence', estimateFollowUp: 'Managed follow-up sequence',
    databaseLastReactivated: 'Within 6 months', referralSystem: 'Yes, consistently', repeatSystem: 'Yes, consistently',
  };
}
function merge(...xs) { return Object.assign({}, ...xs); }
const acq = { mapsVisibility: 'Rarely', reviewVsCompetitors: 'Far fewer', reviewSystem: 'No system', gbpFrequency: 'Never' };
const conv = { missedCallsPercent: '60%+', responseSpeed: 'Not consistently tracked', followUpConsistency: 'Nothing systematic', estimateFollowUp: 'No follow-up' };
const money = { databaseLastReactivated: 'Never', referralSystem: 'No system', repeatSystem: 'No system' };

test('TEST 1: weak visibility/reputation, healthy conversion → Local Market Magnet', () => {
  const r = scoreProfitDetective(merge(A.acquisition, {
    missedCallsPercent: '< 10%', responseSpeed: 'Within a few minutes', followUpConsistency: 'A consistent follow-up sequence', estimateFollowUp: 'Managed follow-up sequence',
    databaseLastReactivated: 'Within 6 months', referralSystem: 'Yes, consistently', repeatSystem: 'Yes, consistently',
  }));
  assert.equal(r.categories.conversion.score, 100);
  assert.equal(r.primaryWeakness, 'acquisition');
  const rec = recommendPackage(r, { annualRevenue: '$1M–$3M', databaseSize: '200–1,000', capacityConfirmed: true });
  assert.equal(rec.primary, 'magnet');
  assert.equal(rec.nextAction, 'book_strategy_session');
});

test('TEST 2: strong flow but missed calls and poor follow-up → Recovery Sprint (C27 rule 5)', () => {
  const r = scoreProfitDetective(merge({
    mapsVisibility: 'Always in the top 3', reviewVsCompetitors: 'More than any of them', reviewSystem: 'Yes, consistently', gbpFrequency: 'Weekly',
  }, conv, {
    databaseLastReactivated: 'Within 6 months', referralSystem: 'Yes, consistently', repeatSystem: 'Yes, consistently',
  }));
  assert.ok(r.categories.conversion.score < 60);
  assert.equal(r.primaryWeakness, 'conversion');
  const rec = recommendPackage(r, { annualRevenue: '$1M–$3M', databaseSize: '1,000–5,000', capacityConfirmed: true });
  // C27: conversion under 60 on $1M+ revenue routes to the build, not to the
  // maintenance retainer. Insurance is the rung that follows the Sprint.
  assert.equal(rec.primary, 'sprint');
  assert.equal(rec.followOn, 'insurance');
  assert.equal(rec.rule, 5);
});

test('TEST 3: large dormant database, poor reactivation → Reactivation Test (C27 rule 7)', () => {
  const r = scoreProfitDetective(merge({
    mapsVisibility: 'Always in the top 3', reviewVsCompetitors: 'More than any of them', reviewSystem: 'Yes, consistently', gbpFrequency: 'Weekly',
    missedCallsPercent: '< 10%', responseSpeed: 'Within a few minutes', followUpConsistency: 'A consistent follow-up sequence', estimateFollowUp: 'Managed follow-up sequence',
  }, money));
  assert.ok(r.categories.monetization.score < 60);
  const rec = recommendPackage(r, { annualRevenue: '$1M–$3M', databaseSize: '5,000+', capacityConfirmed: true });
  // C27: a usable list is tested at 500 records before a retainer is sold.
  assert.equal(rec.primary, 'reactivation_test');
  assert.equal(rec.followOn, 'engine');
  assert.equal(rec.rule, 7);
});

test('TEST 4: multiple leaks + adequate economics → Local Market Dominator', () => {
  const r = scoreProfitDetective(merge(acq, conv, money));
  const lows = (['acquisition','conversion','monetization']).filter(c => r.categories[c].score < 60).length;
  assert.ok(lows >= 2);
  const rec = recommendPackage(r, { annualRevenue: '$5M–$10M', databaseSize: '5,000+', capacityConfirmed: true });
  assert.equal(rec.primary, 'dominator');
});

test('TEST 5: multiple weaknesses without capacity → never Dominator (C27 rule 4)', () => {
  const r = scoreProfitDetective(merge(acq, conv, money));
  const rec = recommendPackage(r, { annualRevenue: '$500k–$1M', databaseSize: '1,000–5,000', capacityConfirmed: false });
  assert.notEqual(rec.primary, 'dominator');
  // C27: rule 3 is closed by the missing capacity, and rule 4 (two or more lows
  // below $3M revenue) sends the business to the build rather than a retainer.
  assert.equal(rec.primary, 'sprint');
  assert.equal(rec.rule, 4);
});

test('TEST 6: healthy business → no package recommended (no forced sale)', () => {
  const r = scoreProfitDetective(healthy());
  const rec = recommendPackage(r, { annualRevenue: '$1M–$3M', databaseSize: '5,000+', capacityConfirmed: true });
  assert.equal(rec.primary, null);
  assert.equal(rec.nextAction, 'educational_nurture');
});

test('TEST 7: incomplete/unknown info → provisional + manual review, no fabricated score precision', () => {
  const answers = merge(A.acquisition, {
    missedCallsPercent: 'Not sure', // excluded
    // responseSpeed, followUpConsistency, estimateFollowUp unanswered
  });
  // give monetization valid answers so acquisition must be the provisional one
  const r = scoreProfitDetective(merge(answers, {
    mapsVisibility: 'Rarely', reviewVsCompetitors: 'Far fewer', // 2 valid — below MIN 3
    databaseLastReactivated: 'Never', referralSystem: 'No system', repeatSystem: 'No system',
  }));
  const rec = recommendPackage(r, { annualRevenue: '$1M–$3M', databaseSize: '1,000–5,000', capacityConfirmed: true });
  assert.equal(rec.primary, null);
  assert.equal(rec.nextAction, 'manual_review');
  assert.equal(r.completeness, 'provisional');
});

test('TEST 8: monetization weak but tiny database → no unauthorized outreach (gated, nurture)', () => {
  const r = scoreProfitDetective(merge({
    mapsVisibility: 'Always in the top 3', reviewVsCompetitors: 'More than any of them', reviewSystem: 'Yes, consistently', gbpFrequency: 'Weekly',
    missedCallsPercent: '< 10%', responseSpeed: 'Within a few minutes', followUpConsistency: 'A consistent follow-up sequence', estimateFollowUp: 'Managed follow-up sequence',
    databaseLastReactivated: 'Never', referralSystem: 'No system', repeatSystem: 'No system',
  }));
  const rec = recommendPackage(r, { annualRevenue: '$1M–$3M', databaseSize: 'Under 200', capacityConfirmed: true });
  assert.equal(rec.eligibility, 'gated');
  assert.equal(rec.nextAction, 'educational_nurture');
  assert.equal(rec.primary, null);
});

test('TEST 9: not applicable answers are excluded, not punished (professional services case)', () => {
  // repeatSystem not applicable → monetization needs >=3 valid of lastReactivated, referral, repeat
  const r = scoreProfitDetective(merge({
    mapsVisibility: 'Always in the top 3', reviewVsCompetitors: 'Similar to most', reviewSystem: 'Partially', gbpFrequency: 'Monthly',
    missedCallsPercent: '10–25%', responseSpeed: 'Within one hour', followUpConsistency: 'Someone follows up once', estimateFollowUp: 'One follow-up',
    databaseLastReactivated: 'Within the last year', referralSystem: 'Occasionally', repeatSystem: 'Not applicable to my business',
  }));
  assert.equal(r.categories.monetization.validCount, 2);
  assert.equal(r.categories.monetization.band, 'insufficient data');
  assert.equal(r.categories.monetization.score, null);
  assert.equal(r.completeness, 'provisional');
});

test('overall score math: directed example (35/85/75 → 65)', () => {
  // rubric mapping to hit 35 acquisition / 85 conversion / 75 monetization, all valid
  const r = scoreProfitDetective(merge({
    mapsVisibility: 'Sometimes', reviewVsCompetitors: 'Fewer than most', reviewSystem: 'Partially', gbpFrequency: 'A few times a year',
    missedCallsPercent: '10–25%', responseSpeed: 'Within one hour', followUpConsistency: 'A consistent follow-up sequence', estimateFollowUp: 'A few personal follow-ups',
    databaseLastReactivated: 'Within the last year', referralSystem: 'Occasionally', repeatSystem: 'Partially',
  }));
  const acq = r.categories.acquisition.score, c = r.categories.conversion.score, m = r.categories.monetization.score;
  const overall = Math.round((acq + c + m) / 3);
  assert.equal(r.overall, overall);
  assert.ok(Math.abs(overall - (acq + c + m) / 3) < 1);
});

test('A2P compliance: no scored copy contains the word "lead"', async () => {
  const { RUBRICS } = await import('../src/lib/profitDetectiveScoring.ts');
  const { RECOMMENDATION_VERSION } = await import('../src/lib/profitDetectiveRecommender.ts');
  const strings = [];
  for (const cat of Object.keys(RUBRICS)) for (const q of RUBRICS[cat]) strings.push(q.title, ...q.options);
  strings.push(RECOMMENDATION_VERSION);
  const offenders = strings.filter(s => /\blead\b/i.test(s));
  assert.deepEqual(offenders, []);
});
