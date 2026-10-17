export type AdaptivePath = 'lead_capture' | 'database_reactivation' | 'owner_independence';

export interface AdaptiveRecoveryResult {
  score: number;
  label: string;
  answeredWeight: number;
}

type Answers = Record<string, string>;

type WeightedQuestion = {
  field: string;
  weight: number;
  values: Record<string, number>;
};

function weightedScore(answers: Answers, questions: WeightedQuestion[]): AdaptiveRecoveryResult {
  const answered = questions.filter((question) => answers[question.field]);
  const answeredWeight = answered.reduce((sum, question) => sum + question.weight, 0);
  if (!answeredWeight) return { score: 0, label: 'Preliminary signal', answeredWeight: 0 };

  const points = answered.reduce((sum, question) => sum + (question.values[answers[question.field]] ?? 0) * question.weight, 0);
  const score = Math.round(points / answeredWeight);
  const label = score >= 75 ? 'High-priority recovery opportunity' : score >= 50 ? 'Significant recovery opportunity' : score >= 25 ? 'Moderate recovery opportunity' : 'Limited opportunity identified';
  return { score, label, answeredWeight };
}

const PATH_QUESTIONS: Record<AdaptivePath, WeightedQuestion[]> = {
  lead_capture: [
    { field: 'missedCallsPercent', weight: 35, values: { '< 10%': 0, '10–25%': 25, '25–40%': 60, '40–60%': 80, '60%+': 100 } },
    { field: 'phoneAnswering', weight: 25, values: { 'Owner / family member': 100, 'Office staff / dispatcher': 50, 'Call center / answering service': 25, 'Answering service': 0 } },
    { field: 'leadTracking', weight: 15, values: { No: 100, 'Sometimes / manually': 50, 'Yes, fully tracked': 0 } },
    { field: 'estimateFollowUp', weight: 25, values: { 'No follow-up': 100, 'Manual follow-up': 50, 'Follow-up on a schedule': 0 } },
  ],
  database_reactivation: [
    { field: 'pastCustomerCount', weight: 40, values: { '< 500': 20, '500 – 2,000': 50, '2,000 – 5,000': 80, '5,000+': 100 } },
    { field: 'pastCustomerOutreach', weight: 35, values: { Never: 100, 'Once per year': 55, 'Multiple times per year': 0 } },
    { field: 'estimateFollowUp', weight: 25, values: { 'No follow-up': 100, 'Manual follow-up': 50, 'Follow-up on a schedule': 0 } },
  ],
  owner_independence: [
    { field: 'ownerDependence', weight: 40, values: { 'The business would keep running': 0, 'Some decisions would wait for me': 35, 'Operations would slow significantly': 70, 'The business would largely stop': 100 } },
    { field: 'scoreboardAccess', weight: 25, values: { No: 100, 'Kind of': 50, Yes: 0 } },
    { field: 'documentOrganization', weight: 35, values: { "Everything is easy to find": 0, "We can find most things, but it's scattered": 50, "It's a mess": 100 } },
  ],
};

export function calculateHiddenProfitRecoveryScore(answers: Answers, path: AdaptivePath | null): AdaptiveRecoveryResult {
  if (!path) return { score: 0, label: 'Preliminary signal', answeredWeight: 0 };
  return weightedScore(answers, PATH_QUESTIONS[path]);
}

export function calculateFixedHiddenProfitRecoveryScore(answers: Answers): AdaptiveRecoveryResult {
  const results = (Object.keys(PATH_QUESTIONS) as AdaptivePath[]).map((path) => calculateHiddenProfitRecoveryScore(answers, path));
  return results.reduce((best, current) => current.score > best.score ? current : best, results[0]);
}

export function normalizeAdaptiveAnswers(answers: Answers): Answers {
  const normalized = { ...answers };
  const replacements: Record<string, Record<string, string>> = {
    leadTracking: { 'Sometimes / manually': 'Sort of', 'Yes, fully tracked': 'Yes' },
    estimateFollowUp: { 'No follow-up': 'No real process', 'Manual follow-up': 'Sometimes, but not consistent', 'Follow-up on a schedule': 'Yes, every quote gets multiple follow-ups' },
    pastCustomerOutreach: { Never: 'Not really', 'Once per year': 'Yes, once a year or less', 'Multiple times per year': 'Yes, multiple times a year' },
    yearsInBusiness: { 'Less than 3 years': '<3' },
  };
  for (const [field, values] of Object.entries(replacements)) {
    const value = normalized[field];
    if (value && values[value]) normalized[field] = values[value];
  }
  return normalized;
}
