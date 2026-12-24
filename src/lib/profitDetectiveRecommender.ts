// ── Offer recommendation — thin wrapper over the ratified routing table ─────
// Directive 2026-12-03 §12 asked for one deterministic primary offer with a
// rationale. The ladder ratified 2026-12-24 (C27) replaced "pick the weakest
// category" with §5's ordered rules, because the weakest-category engine
// recommended a $497/mo maintenance package to a business the ladder routes to
// the $3,500 build. Selection lives in offerRouting.ts; this file keeps the
// shape the pages, the payload and the CRM already speak.

import type { Category, ProfitDetectiveResult } from './profitDetectiveScoring';
import type { OfferId } from '../config/offers';
import {
  routeOffer,
  type DatabaseEvidence,
  type OfferRoute,
  ROUTING_VERSION,
} from './offerRouting.ts';

export const RECOMMENDATION_VERSION = 'pd2-recommendation-v3';

export interface Qualification {
  goal?: 'recover_hidden_profits' | 'business_freedom';
  freedomScore?: number | null;
  annualRevenue?: string;
  avgJobValue?: string;
  databaseSize?: string;        // legacy field: see databaseEvidenceFromLegacySize
  monthlyCallVolume?: string;
  marketingBudgetAck?: boolean;
  capacityConfirmed?: boolean;
  databaseEvidence?: DatabaseEvidence;   // preferred: what the answers actually said
  openEstimates?: number | null;
  avgTicket?: number | null;
  freedomScore?: number | null;
  exitTimelineYears?: number | null;
}

export interface Recommendation {
  version: string;
  primary: OfferId | null;              // null only when the route is "no offer"
  followOn: OfferId | null;
  rule: number;
  name: string;
  priceLabel: string;
  rationale: string;
  confidence: 'high' | 'medium' | 'low';
  eligibility: 'eligible' | 'gated' | 'insufficient_info';
  alternativeForInternalReview: OfferId | null;
  missingInformation: string[];
  nextAction: 'book_strategy_session' | 'manual_review' | 'educational_nurture' | 'no_offer';
  dataGaps: string[];
  route: OfferRoute;
}

// The legacy field carried bands the live quiz never asked. Kept so older
// callers still work, mapped conservatively: only a band clearly at or above
// 500 records counts as evidence, and anything ambiguous stays unknown.
export function databaseEvidenceFromLegacySize(size: string | undefined): DatabaseEvidence {
  if (!size) return 'unknown';
  if (size === 'No list' || size === 'Under 200' || size === 'None') return 'none';
  if (size.includes('1,000') || size.includes('5,000') || size.includes('+')) return 'at_least_500';
  return 'unknown';
}

const scoreOf = (categories: ProfitDetectiveResult['categories'], c: Category): number | null =>
  categories[c]?.score ?? null;

export function recommendPackage(r: ProfitDetectiveResult, q: Qualification): Recommendation {
  const route = routeOffer({
    goal: q.goal ?? 'recover_hidden_profits',
    freedomScore: q.freedomScore ?? null,
    categories: {
      acquisition: scoreOf(r.categories, 'acquisition'),
      conversion: scoreOf(r.categories, 'conversion'),
      monetization: scoreOf(r.categories, 'monetization'),
    },
    completeness: r.completeness,
    annualRevenue: q.annualRevenue,
    capacityConfirmed: q.capacityConfirmed,
    databaseEvidence: q.databaseEvidence ?? databaseEvidenceFromLegacySize(q.databaseSize),
    openEstimates: q.openEstimates ?? null,
    avgTicket: q.avgTicket ?? null,
  });

  const noOffer = route.offer === 'no_offer';
  const eligibility: Recommendation['eligibility'] =
    route.rule === 2 ? 'insufficient_info' : route.rule === 8 || route.rule === 0 ? 'gated' : 'eligible';
  const confidence: Recommendation['confidence'] =
    route.rule === 0 || route.rule === 2 ? 'low' : route.offer === 'dominator' || route.offer === 'unsold_estimates' ? 'medium' : 'high';

  return {
    version: RECOMMENDATION_VERSION,
    primary: noOffer ? null : route.offer,
    followOn: route.followOn,
    rule: route.rule,
    name: noOffer ? '' : route.name,
    priceLabel: noOffer ? '' : route.priceLabel,
    rationale: route.rationale,
    confidence,
    eligibility,
    alternativeForInternalReview: noOffer ? null : route.followOn,
    missingInformation: route.dataGaps,
    nextAction: noOffer ? (route.nextAction === 'manual_review' ? 'manual_review' : 'educational_nurture') : 'book_strategy_session',
    dataGaps: route.dataGaps,
    route,
  };
}

export { ROUTING_VERSION };
