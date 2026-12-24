// ── §5 routing table, one test per rule (C27, ratified 2026-12-24) ──────────
import test from 'node:test';
import assert from 'node:assert/strict';
import { routeOffer, revenueFloor, databaseEvidenceFromAnswer, databaseEvidenceFromCountAnswer, openEstimatesFromAnswer, avgTicketFromAnswer } from '../src/lib/offerRouting.ts';

const cats = (a, c, m) => ({ acquisition: a, conversion: c, monetization: m });
const recovery = (over = {}) => ({
  goal: 'recover_hidden_profits',
  categories: cats(70, 70, 70),
  completeness: 'complete',
  annualRevenue: '$1M–$3M',
  capacityConfirmed: false,
  databaseEvidence: 'unknown',
  ...over,
});

test('rule 1: every category 80+ sells nothing', () => {
  const r = routeOffer(recovery({ categories: cats(85, 90, 82) }));
  assert.equal(r.rule, 1);
  assert.equal(r.offer, 'no_offer');
  assert.equal(r.nextAction, 'educational_nurture');
});

test('rule 2: an incomplete score is reviewed, never routed', () => {
  const r = routeOffer(recovery({ categories: cats(30, null, 30) }));
  assert.equal(r.rule, 2);
  assert.equal(r.offer, 'no_offer');
  assert.equal(r.nextAction, 'manual_review');
  assert.ok(r.dataGaps.includes('conversion answers'));
});

test('rule 3: two lows at $3M+ with capacity gets the Dominator', () => {
  const r = routeOffer(recovery({ categories: cats(40, 40, 70), annualRevenue: '$5M–$10M', capacityConfirmed: true }));
  assert.equal(r.rule, 3);
  assert.equal(r.offer, 'dominator');
});

test('rule 3 needs capacity: without it the same profile falls through to rule 5', () => {
  const r = routeOffer(recovery({ categories: cats(40, 40, 70), annualRevenue: '$5M–$10M', capacityConfirmed: false }));
  // Rule 4 is bounded below $3M, so a $5M business without capacity is routed by
  // the conversion rule instead — the ladder builds first, then sells maintenance.
  assert.equal(r.rule, 5);
  assert.equal(r.offer, 'sprint');
});

test('rule 4: two lows below $3M builds first — this is the proof profile', () => {
  const r = routeOffer(recovery({ categories: cats(33, 40, 33), annualRevenue: '$1M–$3M' }));
  assert.equal(r.rule, 4);
  assert.equal(r.offer, 'sprint');
  assert.equal(r.priceLabel, '$3,500 · two weeks');
});

test('rule 5: conversion alone under 60 on $1M+ still routes to the build', () => {
  const r = routeOffer(recovery({ categories: cats(90, 40, 90), annualRevenue: '$1M–$3M' }));
  assert.equal(r.rule, 5);
  assert.equal(r.offer, 'sprint');
  assert.equal(r.followOn, 'insurance');
});

test('rule 6: conversion under 60 below $1M sells capture, not a rebuild', () => {
  const r = routeOffer(recovery({ categories: cats(90, 40, 90), annualRevenue: '$500k–$1M' }));
  assert.equal(r.rule, 6);
  assert.equal(r.offer, 'insurance');
});

test('rule 7: a list worked at volume is tested before a retainer', () => {
  const r = routeOffer(recovery({ categories: cats(90, 90, 40), databaseEvidence: 'at_least_500' }));
  assert.equal(r.rule, 7);
  assert.equal(r.offer, 'reactivation_test');
  assert.equal(r.followOn, 'engine');
});

test('rule 8: no usable list means no outreach is sold', () => {
  const r = routeOffer(recovery({ categories: cats(90, 90, 40), databaseEvidence: 'none' }));
  assert.equal(r.rule, 8);
  assert.equal(r.offer, 'no_offer');
  assert.equal(r.nextAction, 'educational_nurture');
});

test('rule 8 is not assumed: an unknown database records the gap instead', () => {
  const r = routeOffer(recovery({ categories: cats(90, 90, 40), databaseEvidence: 'unknown' }));
  assert.equal(r.rule, 0);
  assert.ok(r.dataGaps.includes('database size'));
});

test('rule 9: acquisition alone gets the Magnet', () => {
  const r = routeOffer(recovery({ categories: cats(40, 90, 90) }));
  assert.equal(r.rule, 9);
  assert.equal(r.offer, 'magnet');
  assert.equal(r.priceLabel, '$497/mo');
});

test('rule 10: enough open estimates with a big ticket earns a commission', () => {
  const r = routeOffer(recovery({ categories: cats(70, 70, 70), openEstimates: 60, avgTicket: 5000 }));
  assert.equal(r.rule, 10);
  assert.equal(r.offer, 'unsold_estimates');
  assert.equal(r.priceLabel, '15% of collected · 90-day window');
});

test('rule 10 does not fire on a small ticket', () => {
  const r = routeOffer(recovery({ categories: cats(70, 70, 70), openEstimates: 60, avgTicket: 900 }));
  assert.notEqual(r.rule, 10);
  assert.equal(r.offer, 'no_offer');
});

test('rule 11: a freedom score under 45 gets the Accelerator', () => {
  const r = routeOffer({ goal: 'business_freedom', freedomScore: 38, categories: cats(0, 0, 0) });
  assert.equal(r.rule, 11);
  assert.equal(r.offer, 'legacy_accelerator');
  assert.equal(r.priceLabel, '$7,500 · 90 days');
});

test('rule 12: the 45-64 band builds first and names the partnership next', () => {
  const r = routeOffer({ goal: 'business_freedom', freedomScore: 55, categories: cats(0, 0, 0) });
  assert.equal(r.rule, 12);
  assert.equal(r.offer, 'legacy_accelerator');
  assert.equal(r.followOn, 'legacy_growth');
});

test('rule 13: healthy freedom with an exit inside three years gets the partnership', () => {
  const r = routeOffer({ goal: 'business_freedom', freedomScore: 72, exitTimelineYears: 2, categories: cats(0, 0, 0) });
  assert.equal(r.rule, 13);
  assert.equal(r.offer, 'legacy_growth');
  assert.equal(r.priceLabel, '$2,500/mo');
});

test('freedom without an exit timeline is not sold a partnership', () => {
  const r = routeOffer({ goal: 'business_freedom', freedomScore: 72, categories: cats(0, 0, 0) });
  assert.equal(r.offer, 'no_offer');
  assert.ok(r.dataGaps.includes('exit timeline'));
});

test('an unknown revenue band cannot answer a revenue-gated rule', () => {
  const r = routeOffer(recovery({ categories: cats(40, 40, 33), annualRevenue: 'About two million' }));
  assert.equal(r.offer, 'no_offer');
  assert.ok(r.dataGaps.includes('annual revenue band'));
});

test('revenue bands parse to their floor', () => {
  assert.equal(revenueFloor('$3M–$5M'), 3000000);
  assert.equal(revenueFloor('Under $500k'), 0);
  assert.equal(revenueFloor('$10M+'), 10000000);
  assert.equal(revenueFloor('nonsense'), null);
});

test('database evidence comes from the answer, not from an invented count', () => {
  assert.equal(databaseEvidenceFromAnswer('No usable customer list'), 'none');
  assert.equal(databaseEvidenceFromAnswer('Regular campaigns'), 'at_least_500');
  assert.equal(databaseEvidenceFromAnswer('Manual outreach'), 'unknown');
  assert.equal(databaseEvidenceFromAnswer(undefined), 'unknown');
});

test('A2P: no offer name or price label contains the word "lead"', async () => {
  const { OFFERS } = await import('../src/lib/offerRouting.ts');
  const offenders = OFFERS.filter((o) => /\blead\b/i.test(o.name) || /\blead\b/i.test(o.priceLabel));
  assert.deepEqual(offenders.map((o) => o.id), []);
});

test('the count question is what makes row 1 reachable', () => {
  const r = routeOffer(recovery({ categories: cats(90, 90, 40), databaseEvidence: databaseEvidenceFromCountAnswer('500–1,500') }));
  assert.equal(r.rule, 7);
  assert.equal(r.offer, 'reactivation_test');
});

test('every count band maps to a usable evidence state', () => {
  assert.equal(databaseEvidenceFromCountAnswer('None I could use'), 'none');
  assert.equal(databaseEvidenceFromCountAnswer('Under 500'), 'under_500');
  assert.equal(databaseEvidenceFromCountAnswer('500–1,500'), 'at_least_500');
  assert.equal(databaseEvidenceFromCountAnswer('1,500–5,000'), 'at_least_500');
  assert.equal(databaseEvidenceFromCountAnswer('Over 5,000'), 'at_least_500');
  assert.equal(databaseEvidenceFromCountAnswer(undefined), 'unknown');
});

test('a list under 500 is not sold a 500-record test', () => {
  const r = routeOffer(recovery({ categories: cats(90, 90, 40), databaseEvidence: 'under_500' }));
  assert.equal(r.rule, 8);
  assert.equal(r.offer, 'no_offer');
});

test('the count question is live and answers only its own five options', async () => {
  const { RECOVERY_QUESTIONS } = await import('../src/lib/assessmentQuestions.ts');
  const q = RECOVERY_QUESTIONS.find((x) => x.field === 'pastCustomerCount');
  assert.ok(q, 'the question must be in the live recovery branch');
  assert.equal(q.options.length, 5);
  for (const o of q.options) assert.notEqual(databaseEvidenceFromCountAnswer(o), 'unknown', o);
});

test('the estimate and ticket questions make row 7 reachable', () => {
  const r = routeOffer(recovery({
    categories: cats(70, 70, 70),
    openEstimates: openEstimatesFromAnswer('50–150'),
    avgTicket: avgTicketFromAnswer('$4,000–$10,000'),
  }));
  assert.equal(r.rule, 10);
  assert.equal(r.offer, 'unsold_estimates');
});

test('bands map to their floor, so a straddling band cannot clear the threshold', () => {
  assert.equal(openEstimatesFromAnswer('10–50'), 10);      // not 50
  assert.equal(openEstimatesFromAnswer('50–150'), 50);
  assert.equal(openEstimatesFromAnswer('None right now'), 0);
  assert.equal(avgTicketFromAnswer('$1,500–$4,000'), 1500); // not 4000
  assert.equal(avgTicketFromAnswer('$4,000–$10,000'), 4000);
  assert.equal(avgTicketFromAnswer(undefined), null);
  assert.equal(openEstimatesFromAnswer('about a dozen'), null);
});

test('row 7 needs both gates: a big pile of small quotes is not a commission', () => {
  const r = routeOffer(recovery({
    categories: cats(70, 70, 70),
    openEstimates: openEstimatesFromAnswer('Over 150'),
    avgTicket: avgTicketFromAnswer('$500–$1,500'),
  }));
  assert.notEqual(r.rule, 10);
  assert.equal(r.offer, 'no_offer');
});

test('row 7 still loses to an earlier rule: a weak conversion profile builds first', () => {
  const r = routeOffer(recovery({
    categories: cats(70, 40, 70),
    annualRevenue: '$1M–$3M',
    openEstimates: openEstimatesFromAnswer('Over 150'),
    avgTicket: avgTicketFromAnswer('Over $10,000'),
  }));
  assert.equal(r.rule, 5);
  assert.equal(r.offer, 'sprint');
});

test('both questions are live, five options each, and every option parses', async () => {
  const { RECOVERY_QUESTIONS } = await import('../src/lib/assessmentQuestions.ts');
  const est = RECOVERY_QUESTIONS.find((q) => q.field === 'openEstimateCount');
  const ticket = RECOVERY_QUESTIONS.find((q) => q.field === 'averageTicket');
  assert.ok(est && ticket, 'both questions must be on the recovery branch');
  assert.equal(est.options.length, 5);
  assert.equal(ticket.options.length, 5);
  for (const o of est.options) assert.notEqual(openEstimatesFromAnswer(o), null, o);
  for (const o of ticket.options) assert.notEqual(avgTicketFromAnswer(o), null, o);
});

test('S18: the mission names the routed offer, never a different piece of work', async () => {
  const { missionForRoute } = await import('../src/lib/assessmentQuestions.ts');
  // The exact contradiction C29 exposed: offer = open-quote commission, dollar
  // model = missed calls. The mission must follow the offer.
  assert.equal(missionForRoute('unsold_estimates', 'Missed-call and response recovery'), 'Unsold estimate follow-up');
  assert.equal(missionForRoute('reactivation_test', 'Missed-call and response recovery'), 'Past-customer reactivation');
  assert.equal(missionForRoute('sprint', 'anything'), 'Missed-call and response recovery');
  // Nothing routed: the fallback keeps its authority.
  assert.equal(missionForRoute(null, 'Missed-call and response recovery'), 'Missed-call and response recovery');
  assert.equal(missionForRoute(undefined, 'fallback text'), 'fallback text');
});

test('S18: every offer on the ladder has a mission of its own', async () => {
  const { OFFERS } = await import('../src/lib/offerRouting.ts');
  const { missionForRoute } = await import('../src/lib/assessmentQuestions.ts');
  // The free Check-Up is the front door, never a routed rung, so it needs no mission.
  for (const o of OFFERS.filter((x) => x.track === 'recovery' || x.track === 'freedom')) {
    const m = missionForRoute(o.id, '');
    assert.ok(m.length > 0, o.id + ' has no mission');
    assert.notEqual(m, '');
  }
});

test('every published rung has customer copy, and it carries no internal language', async () => {
  const { OFFERS } = await import('../src/lib/offerRouting.ts');
  const internal = /\b(under 60|over 60|score|scores|scoring|threshold|rule \d|monetization|acquisition|conversion)\b/i;
  for (const o of OFFERS.filter((x) => x.track !== 'none')) {
    assert.ok(o.publicBlurb.length > 40, o.id + ' has no blurb');
    assert.ok(o.publicBullets.length >= 3, o.id + ' has fewer than three bullets');
    for (const b of o.publicBullets) assert.ok(b.length > 5, o.id + ' has an empty bullet');
    assert.ok(!internal.test(o.publicBlurb), o.id + ' blurb leaks internal language: ' + o.publicBlurb);
    for (const b of o.publicBullets) assert.ok(!internal.test(b), o.id + ' bullet leaks internal language: ' + b);
  }
});

test('the published price list matches the ratified amounts exactly', async () => {
  const { offerById } = await import('../src/lib/offerRouting.ts');
  assert.equal(offerById('sprint').priceLabel, '$3,500 · two weeks');
  assert.equal(offerById('reactivation_test').priceLabel, '$500 · 500 records · 30 days');
  assert.equal(offerById('magnet').priceLabel, '$497/mo');
  assert.equal(offerById('insurance').priceLabel, '$697/mo');
  assert.equal(offerById('engine').priceLabel, '$997/mo');
  assert.equal(offerById('dominator').priceLabel, '$1,997/mo');
  assert.equal(offerById('unsold_estimates').priceLabel, '15% of collected · 90-day window');
  assert.equal(offerById('legacy_accelerator').priceLabel, '$7,500 · 90 days');
  assert.equal(offerById('legacy_growth').priceLabel, '$2,500/mo');
});
