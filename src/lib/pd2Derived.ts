// ── PD-2.0 category scores from the EXISTING production goal quiz ───────────
// Maps the current recovery-path questions to the three PD-2.0 categories
// WITHOUT changing the live questionnaire (preserves measurement continuity —
// the directive-specified question set lives in profitDetectiveScoring.ts
// RUBRICS and powers the dedicated Profit Detective flow after owner approval
// of questionnaire changes).
// Higher = healthier, same 0–100 scale and bands as the PD-2.0 engine.

export const PD2_DERIVED_VERSION = 'pd2-derived-v1';

type PointsMap = Record<string, number | null>;

const RECOVERY_POINTS: Record<string, PointsMap> = {
  missedCallsPercent: { '< 10%': 100, '10–25%': 75, '25–40%': 50, '40–60%': 25, '60%+': 0 },
  responseSpeed: { 'Within a few minutes': 100, 'Within one hour': 75, 'Same day': 50, 'One or two business days': 25, 'Not consistently tracked': 0 },
  estimateFollowUp: { 'Documented follow-up sequence': 100, 'Several personal follow-ups': 75, 'One follow-up': 50, 'Inconsistent': 25, 'No follow-up': 0 },
  pastCustomerOutreach: { 'Regular campaigns': 100, 'Occasional reminders': 67, 'Manual outreach': 33, 'Mostly wait for return': 0, 'No usable customer list': 0 },
  websiteConversionPath: { 'Get answers, request service, and move toward booking': 100, 'Request service or submit a form': 67, 'Call or send a basic message': 33, 'Read information and find a phone number': 0, 'We are not sure': null },
  afterHoursHandling: { 'Clear after-hours response path': 100, 'A person is usually available': 67, 'Customers can leave a message': 33, 'They are told to call back during business hours': 0, 'We have not defined this': null },
  opportunityVisibility: { 'We track inquiries, response time, bookings, and follow-up': 100, 'We track some of those items': 67, 'We mainly track completed jobs': 33, 'We rely on memory or scattered systems': 0, 'We have very little visibility': 0 },
};

const CONVERSION_FIELDS = ['missedCallsPercent', 'responseSpeed', 'estimateFollowUp', 'afterHoursHandling'];
const ACQUISITION_FIELDS = ['websiteConversionPath', 'opportunityVisibility'];
const MONETIZATION_FIELDS = ['pastCustomerOutreach'];

function meanScore(answers: Record<string, string>, fields: string[]): number | null {
  const valid: number[] = [];
  const excluded: string[] = [];
  for (const field of fields) {
    const answer = answers[field];
    if (!answer) continue;
    const points = RECOVERY_POINTS[field]?.[answer];
    if (points === undefined || points === null) { excluded.push(field); continue; }
    valid.push(points);
  }
  if (valid.length === 0) return null;
  void excluded;
  return Math.round(valid.reduce((a, b) => a + b, 0) / valid.length);
}

function bandLabel(score: number | null): string {
  if (score === null) return 'insufficient data';
  if (score >= 80) return 'healthy';
  if (score >= 60) return 'needs improvement';
  if (score >= 40) return 'significant leak';
  return 'critical leak';
}

export function derivePd2Scores(answers: Record<string, string>) {
  const acquisition = meanScore(answers, ACQUISITION_FIELDS);
  const conversion = meanScore(answers, CONVERSION_FIELDS);
  const monetization = meanScore(answers, MONETIZATION_FIELDS);
  const valid = [acquisition, conversion, monetization].filter((s): s is number => s !== null);
  const overall = valid.length ? Math.round(valid.reduce((a, b) => a + b, 0) / valid.length) : null;
  const categories: Record<string, { score: number | null; band: string }> = {
    acquisition: { score: acquisition, band: bandLabel(acquisition) },
    conversion: { score: conversion, band: bandLabel(conversion) },
    monetization: { score: monetization, band: bandLabel(monetization) },
  };
  const weaknesses = (Object.keys(categories) as (keyof typeof categories)[])
    .filter((c) => categories[c].score !== null)
    .sort((a, b) => (categories[a].score as number) - (categories[b].score as number));
  return {
    version: PD2_DERIVED_VERSION,
    categories,
    overall,
    primaryWeakness: weaknesses[0] ?? null,
    completeness: valid.length === 3 ? ('complete' as const) : ('provisional' as const),
  };
}
