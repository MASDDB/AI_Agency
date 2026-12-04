// ── Package recommendation engine (deterministic, sales-critical) ───────────
// Directive 2026-12-03 §12. Recommends exactly one primary package from the
// scoring engine's category scores plus economic qualification. Stores
// rationale, confidence, eligibility and next action. The package with the
// strongest credible net benefit wins; suitability beats revenue.

import type { PackageId } from '../config/packages';
import type { Category, ProfitDetectiveResult } from './profitDetectiveScoring';

export const RECOMMENDATION_VERSION = 'pd2-recommendation-v2';

export interface Qualification {
  annualRevenue?: string;
  avgJobValue?: string;
  databaseSize?: string;       // used for eligibility gating only, not health
  monthlyCallVolume?: string;
  marketingBudgetAck?: boolean; // owner-acknowledged budget suitability
  capacityConfirmed?: boolean;  // can handle additional customers
}

export interface Recommendation {
  version: string;
  primary: PackageId | null;
  rationale: string;
  confidence: 'high' | 'medium' | 'low';
  eligibility: 'eligible' | 'gated' | 'insufficient_info';
  alternativeForInternalReview: PackageId | null;
  missingInformation: string[];
  nextAction: 'book_strategy_session' | 'manual_review' | 'educational_nurture' | 'no_offer';
}

interface PackageRule {
  id: PackageId;
  fits: (r: ProfitDetectiveResult, q: Qualification) => boolean;
  describe: string;
}

const LOW_THRESHOLD = 60;

// Dominator requires >=2 categories below 60 AND monetization eligibility is
// NOT required (it includes the engine), but budget/capacity is.
const canCarryDominator = (q: Qualification): boolean =>
  q.capacityConfirmed === true && q.annualRevenue !== undefined &&
  ['$3M–$5M', '$5M–$10M', '$10M+'].includes(q.annualRevenue);

const rules: PackageRule[] = [
  {
    id: 'dominator',
    fits: (r, q) => {
      const lows = (['acquisition', 'conversion', 'monetization'] as Category[])
        .filter((c) => (r.categories[c].score ?? 100) < LOW_THRESHOLD).length;
      return lows >= 2 && canCarryDominator(q);
    },
    describe: 'at least two categories scored below 60 and the business has the revenue and capacity to carry a combined program',
  },
  {
    id: 'insurance',
    fits: (r) => (r.categories.conversion.score ?? 101) < LOW_THRESHOLD,
    describe: 'customer conversion is the primary actionable weakness',
  },
  {
    id: 'magnet',
    fits: (r) => (r.categories.acquisition.score ?? 101) < LOW_THRESHOLD,
    describe: 'customer acquisition is the primary actionable weakness',
  },
  {
    id: 'engine',
    fits: (r, q) => {
      const score = r.categories.monetization.score;
      const hasDatabase = q.databaseSize !== undefined && q.databaseSize !== 'No list' && q.databaseSize !== 'Under 200';
      return (score ?? 101) < LOW_THRESHOLD && hasDatabase;
    },
    describe: 'monetization is the primary weakness AND the database has enough eligible contacts to make reactivation economic',
  },
];

export function recommendPackage(r: ProfitDetectiveResult, q: Qualification): Recommendation {
  const missing: string[] = [];
  if (r.categories.conversion.score === null) missing.push('conversion answers');
  if (r.categories.acquisition.score === null) missing.push('acquisition answers');
  if (r.categories.monetization.score === null) missing.push('monetization answers');
  if (q.annualRevenue === undefined) missing.push('annual revenue');

  const allHealthy = (['acquisition', 'conversion', 'monetization'] as Category[])
    .every((c) => (r.categories[c].score ?? 0) >= 80);

  // All systems healthy: do not force a sale (directive exception).
  if (allHealthy) {
    return {
      version: RECOMMENDATION_VERSION,
      primary: null,
      rationale: 'All three diagnostic categories score healthy (80+). No package recommended at this time.',
      confidence: 'high',
      eligibility: 'eligible',
      alternativeForInternalReview: null,
      missingInformation: [],
      nextAction: 'educational_nurture',
    };
  }

  // Insufficient data: provisional → manual review, never fabricated precision.
  if (r.completeness === 'provisional' || r.categories.conversion.score === null || r.categories.acquisition.score === null) {
    return {
      version: RECOMMENDATION_VERSION,
      primary: null,
      rationale: 'Insufficient valid answers to score at least one category. Provisional assessment — route for manual review rather than generate a misleading recommendation.',
      confidence: 'low',
      eligibility: 'insufficient_info',
      alternativeForInternalReview: null,
      missingInformation: missing,
      nextAction: 'manual_review',
    };
  }

  // Eligibility gate: monetization weakness but no usable database → do not
  // recommend outreach that cannot legally/economically run.
  const monetizationWeak = (r.categories.monetization.score ?? 100) < LOW_THRESHOLD;
  const databaseUsable = q.databaseSize !== undefined && q.databaseSize !== 'No list' && q.databaseSize !== 'Under 200';
  const conversionOk = (r.categories.conversion.score ?? 100) >= LOW_THRESHOLD;
  const acquisitionOk = (r.categories.acquisition.score ?? 100) >= LOW_THRESHOLD;
  if (monetizationWeak && !databaseUsable && conversionOk && acquisitionOk) {
    return {
      version: RECOMMENDATION_VERSION,
      primary: null,
      rationale: 'Monetization is weak but the database is too small or absent for a reactivation package to be economic. No unauthorized or non-viable outreach recommendation. Route to educational nurture.',
      confidence: 'high',
      eligibility: 'gated',
      alternativeForInternalReview: 'insurance',
      missingInformation: databaseUsable ? [] : ['usable database size'],
      nextAction: 'educational_nurture',
    };
  }

  // Rank applicable rules; within multiple matches prefer the one whose
  // category is weakest (strongest credible net benefit).
  const matches = rules.filter((rule) => rule.fits(r, q));
  if (matches.length === 0) {
    return {
      version: RECOMMENDATION_VERSION,
      primary: null,
      rationale: 'Weaknesses present but none meets a package rule threshold with the information provided. Manual review.',
      confidence: 'low',
      eligibility: 'insufficient_info',
      alternativeForInternalReview: null,
      missingInformation: missing,
      nextAction: 'manual_review',
    };
  }

  const catOf: Record<PackageId, Category> = { magnet: 'acquisition', insurance: 'conversion', engine: 'monetization', dominator: 'acquisition' };
  const best = matches.sort((a, b) => {
    if (a.id === 'dominator' && b.id === 'dominator') return 0;
    const sa = a.id === 'dominator' ? r.categories.acquisition.score ?? 0 : r.categories[catOf[a.id]].score ?? 0;
    const sb = b.id === 'dominator' ? r.categories.acquisition.score ?? 0 : r.categories[catOf[b.id]].score ?? 0;
    return sa - sb; // weaker category first
  })[0];

  const primaryWeakScore = r.categories[r.primaryWeakness ? r.primaryWeakness : catOf[best.id]].score;

  // Alternative for internal review: the second applicable rule or the
  // runner-up weakness package.
  const alt = matches.find((m) => m.id !== best.id)?.id ?? null;

  return {
    version: RECOMMENDATION_VERSION,
    primary: best.id,
    rationale: `${best.describe} (primary weakness: ${r.primaryWeakness ?? catOf[best.id]}, category score ${primaryWeakScore}).`,
    confidence: best.id === 'dominator' ? 'medium' : 'high',
    eligibility: 'eligible',
    alternativeForInternalReview: alt,
    missingInformation: missing,
    nextAction: 'book_strategy_session',
  };
}
