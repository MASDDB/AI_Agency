// ── Profit Detective 2.0 scoring engine (deterministic) ─────────────────────
// Directive 2026-12-03 §11. Three category scores (acquisition, conversion,
// monetization), each 0–100 where HIGHER = healthier. Overall Hidden Profit
// Score = mean of category scores. Versioned as scoring_v2; responses, inputs
// and timestamps are stored by the submission handler for reproducibility.
// AI is used downstream for narrative only — never to modify these numbers.

// Qualitative rubric (directive): No effective system: 0, Inconsistent/manual:
// 33, Partially effective: 67, Consistently effective: 100, Unknown/N/A:
// excluded from scoring and flagged.

export const SCORING_VERSION = 'pd2-scoring-v2';

export type Category = 'acquisition' | 'conversion' | 'monetization';

export interface RubricEntry {
  field: string;
  title: string;
  options: string[];
  // Exact answer string -> points. null = unknown/N/A: excluded + flagged.
  rubric: Record<string, number | null>;
}

export interface CategoryScore {
  score: number | null;        // null when fewer than 3 valid answers
  validCount: number;
  excluded: string[];          // fields excluded as unknown/not applicable
  band: 'healthy' | 'needs improvement' | 'significant leak' | 'critical leak' | 'insufficient data';
}

export interface ProfitDetectiveResult {
  version: string;
  categories: Record<Category, CategoryScore>;
  overall: number | null;      // null unless all three categories sufficiently supported
  completeness: 'complete' | 'provisional';
  primaryWeakness: Category | null;
  ranked: { category: Category; score: number | null; band: CategoryScore['band'] }[];
}

type Rubrics = Record<Category, RubricEntry[]>;

export const RUBRICS: Rubrics = {
  acquisition: [
    {
      field: 'mapsVisibility',
      title: 'When a customer searches Google Maps for your main service, how consistently does your business appear in the top results?',
      options: ['Always in the top 3', 'Often but not always', 'Sometimes', 'Rarely', 'No idea'],
      rubric: { 'Always in the top 3': 100, 'Often but not always': 67, 'Sometimes': 33, 'Rarely': 0, 'No idea': null },
    },
    {
      field: 'reviewVsCompetitors',
      title: 'How does your number of Google reviews compare with your top local competitors?',
      options: ['More than any of them', 'Similar to most', 'Fewer than most', 'Far fewer', 'No idea'],
      rubric: { 'More than any of them': 100, 'Similar to most': 67, 'Fewer than most': 33, 'Far fewer': 0, 'No idea': null },
    },
    {
      field: 'reviewSystem',
      title: 'Do you have a consistent system for requesting honest reviews and responding to them?',
      options: ['Yes, consistently', 'Partially', 'No system', 'No idea'],
      rubric: { 'Yes, consistently': 100, 'Partially': 67, 'No system': 0, 'No idea': null },
    },
    {
      field: 'gbpFrequency',
      title: 'How often is your Google Business Profile updated with posts, photos or service info?',
      options: ['Weekly', 'Monthly', 'A few times a year', 'Never', 'No idea'],
      rubric: { 'Weekly': 100, 'Monthly': 67, 'A few times a year': 33, 'Never': 0, 'No idea': null },
    },
  ],
  conversion: [
    {
      field: 'missedCallsPercent',
      title: 'What percentage of incoming calls go unanswered, including after hours?',
      options: ['< 10%', '10–25%', '25–40%', '40–60%', '60%+', 'Not sure'],
      rubric: { '< 10%': 100, '10–25%': 75, '25–40%': 50, '40–60%': 25, '60%+': 0, 'Not sure': null },
    },
    {
      field: 'responseSpeed',
      title: 'How quickly do you respond to a new customer request?',
      options: ['Within a few minutes', 'Within one hour', 'Same day', 'One or two business days', 'Not consistently tracked'],
      rubric: { 'Within a few minutes': 100, 'Within one hour': 75, 'Same day': 50, 'One or two business days': 25, 'Not consistently tracked': 0 },
    },
    {
      field: 'followUpConsistency',
      title: 'When someone shows interest but does not book, what happens next?',
      options: ['A consistent follow-up sequence', 'Someone follows up once', 'Only if a salesperson remembers', 'Nothing systematic', 'No idea'],
      rubric: { 'A consistent follow-up sequence': 100, 'Someone follows up once': 67, 'Only if a salesperson remembers': 33, 'Nothing systematic': 0, 'No idea': null },
    },
    {
      field: 'estimateFollowUp',
      title: 'What happens to an estimate that is not accepted right away?',
      options: ['Managed follow-up sequence', 'A few personal follow-ups', 'One follow-up', 'Inconsistent', 'No follow-up'],
      rubric: { 'Managed follow-up sequence': 100, 'A few personal follow-ups': 75, 'One follow-up': 50, 'Inconsistent': 25, 'No follow-up': 0 },
    },
  ],
  monetization: [
    {
      field: 'databaseLastReactivated',
      title: 'When did you last run a campaign to reconnect with past customers or old inquiries?',
      options: ['Within 6 months', 'Within the last year', 'More than a year ago', 'Never'],
      rubric: { 'Within 6 months': 100, 'Within the last year': 67, 'More than a year ago': 33, 'Never': 0 },
    },
    {
      field: 'referralSystem',
      title: 'Do you have a systematic referral program?',
      options: ['Yes, consistently', 'Occasionally', 'No system'],
      rubric: { 'Yes, consistently': 100, 'Occasionally': 33, 'No system': 0 },
    },
    {
      field: 'repeatSystem',
      title: 'Do you have a system for repeat purchases, renewals, memberships or recurring revenue?',
      options: ['Yes, consistently', 'Partially', 'No system', 'Not applicable to my business'],
      rubric: { 'Yes, consistently': 100, 'Partially': 67, 'No system': 0, 'Not applicable to my business': null },
    },
  ],
};

// Qualification + financial-modeling fields. Never scored for health
// (directive §10: "Database size establishes opportunity and eligibility. It
// must not be treated as a direct measure of how effectively the database is
// being managed.")
export const QUALIFICATION_FIELDS = ['industry', 'annualRevenue', 'avgJobValue', 'databaseSize'];

const MIN_VALID_PER_CATEGORY = 3;

function band(score: number): CategoryScore['band'] {
  if (score >= 80) return 'healthy';
  if (score >= 60) return 'needs improvement';
  if (score >= 40) return 'significant leak';
  return 'critical leak';
}

export function scoreCategory(answers: Record<string, string>, category: Category): CategoryScore {
  const entry = RUBRICS[category];
  const valid: number[] = [];
  const excluded: string[] = [];
  for (const q of entry) {
    const answer = answers[q.field];
    if (!answer) continue; // unanswered: neither scored nor excluded-flagged
    const points = q.rubric[answer];
    if (points === undefined) {
      excluded.push(q.field); // unknown option string: treat as excluded
      continue;
    }
    if (points === null) {
      excluded.push(q.field);
      continue;
    }
    valid.push(points);
  }
  if (valid.length < MIN_VALID_PER_CATEGORY) {
    return { score: null, validCount: valid.length, excluded, band: 'insufficient data' };
  }
  const score = Math.round(valid.reduce((a, b) => a + b, 0) / valid.length);
  return { score, validCount: valid.length, excluded, band: band(score) };
}

export function scoreProfitDetective(answers: Record<string, string>): ProfitDetectiveResult {
  const categories = {
    acquisition: scoreCategory(answers, 'acquisition'),
    conversion: scoreCategory(answers, 'conversion'),
    monetization: scoreCategory(answers, 'monetization'),
  };
  const scored = (['acquisition', 'conversion', 'monetization'] as Category[])
    .filter((c) => categories[c].score !== null) as Category[];
  const complete = scored.length === 3;
  const overall = complete
    ? Math.round(scored.reduce((sum, c) => sum + (categories[c].score as number), 0) / scored.length)
    : Math.round(scored.reduce((sum, c) => sum + (categories[c].score as number), 0) / Math.max(1, scored.length));

  const ranked = (['acquisition', 'conversion', 'monetization'] as Category[])
    .map((c) => ({ category: c, score: categories[c].score, band: categories[c].band }))
    .sort((a, b) => (a.score ?? 101) - (b.score ?? 101)); // lowest first; unscored sinks below

  const primaryWeakness = complete && scored.length === 3
    ? (ranked.find((r) => r.score !== null && r.band !== 'healthy')?.category ?? null)
    : null;

  return {
    version: SCORING_VERSION,
    categories,
    overall,
    completeness: complete ? 'complete' : 'provisional',
    primaryWeakness,
    ranked,
  };
}
