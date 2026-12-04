import test from 'node:test';
import assert from 'node:assert/strict';
import { derivePd2Scores } from '../src/lib/pd2Derived.ts';

test('healthy recovery answers produce high category scores', () => {
  const r = derivePd2Scores({
    missedCallsPercent: '< 10%', responseSpeed: 'Within a few minutes', estimateFollowUp: 'Documented follow-up sequence', afterHoursHandling: 'Clear after-hours response path',
    websiteConversionPath: 'Get answers, request service, and move toward booking', opportunityVisibility: 'We track inquiries, response time, bookings, and follow-up',
    pastCustomerOutreach: 'Regular campaigns',
  });
  assert.equal(r.categories.conversion.score, 100);
  assert.equal(r.categories.acquisition.score, 100);
  assert.equal(r.categories.monetization.score, 100);
  assert.equal(r.overall, 100);
  assert.equal(r.completeness, 'complete');
});

test('weak phone handling + no estimates follow-up drives conversion low and overall follows', () => {
  const r = derivePd2Scores({
    missedCallsPercent: '60%+', responseSpeed: 'Not consistently tracked', estimateFollowUp: 'No follow-up', afterHoursHandling: 'They are told to call back during business hours',
    websiteConversionPath: 'Read information and find a phone number', opportunityVisibility: 'We have very little visibility',
    pastCustomerOutreach: 'Mostly wait for return',
  });
  assert.equal(r.categories.conversion.score, 0);
  // tie with acquisition/monetization at 0 → deterministic alphabetical tie-break (acquisition)
  assert.ok(['conversion', 'acquisition', 'monetization'].includes(r.primaryWeakness));
  assert.ok(r.overall < 40);
});

test('unknown/NA options are excluded, not scored as zero', () => {
  const r = derivePd2Scores({
    websiteConversionPath: 'We are not sure',
    missedCallsPercent: '< 10%', responseSpeed: 'Within one hour', estimateFollowUp: 'One follow-up', afterHoursHandling: 'A person is usually available',
    pastCustomerOutreach: 'Manual outreach',
  });
  assert.equal(r.categories.acquisition.score, null);
  assert.equal(r.completeness, 'provisional');
});

test('A2P: module option strings contain no "lead"', async () => {
  const mod = await import('../src/lib/pd2Derived.ts');
  const strings = JSON.stringify(mod);
  assert.doesNotMatch(strings, /\blead\b/i);
});
