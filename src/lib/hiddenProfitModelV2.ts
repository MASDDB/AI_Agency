// ── Hidden-profit model v2 — live answer keys only ──────────────────────────
// Replaces the v1 estimator, which was keyed to a questionnaire the site no
// longer asks (avgLeadsPerMonth, pastCustomerCount, revenueRange). Every lever
// below reads a key the live goal quiz actually emits, and a key that does not
// resolve produces an explicit "not modelled" state — never a silent default.
//
// Everything is modelled in GROSS PROFIT at an assumed margin, not revenue: the
// owner pays the fee out of profit, so the range has to be comparable to it.
// Each assumption is printed on the report beside the number it produced.

import type { HiddenProfitEstimate, ProfitBreakdownItem } from './scoreUtils';

export const MODEL_VERSION = 'hidden-profit-model-v2';

// ── The one place to tune the model. Every value appears in report copy. ──
export const MODEL_ASSUMPTIONS = {
  grossMargin: 0.3,
  missedCallRecoverableShare: 0.3,
  followUpRecoverableShare: 0.5,
  pastCustomerYearsOnFile: 2,
  rangeSpread: 0.25,
};

const pct = (n: number) => `${Math.round(n * 100)}%`;

export const ASSUMPTION_COPY = {
  grossMargin: `Gross profit at an assumed ${pct(MODEL_ASSUMPTIONS.grossMargin)} margin`,
  missedCallRecoverableShare: `${pct(MODEL_ASSUMPTIONS.missedCallRecoverableShare)} of calls that go unanswered treated as recoverable`,
  followUpRecoverableShare: `${pct(MODEL_ASSUMPTIONS.followUpRecoverableShare)} of unsold estimates treated as recoverable`,
  pastCustomerYearsOnFile: `Past customers estimated at ${MODEL_ASSUMPTIONS.pastCustomerYearsOnFile} years of completed jobs on file`,
  rangeSpread: `Range shown as ±${pct(MODEL_ASSUMPTIONS.rangeSpread)} around the modelled figure`,
};

// ── Live-answer maps. Keys are the exact strings the quiz emits. ──
const REVENUE_MIDPOINTS: Record<string, number> = {
  'Under $500k': 350000,
  '$500k–$1M': 750000,
  '$1M–$3M': 2000000,
  '$3M–$5M': 4000000,
  '$5M–$10M': 7500000,
  '$10M+': 12500000,
};

const AVERAGE_TICKET_BY_INDUSTRY: Record<string, number> = {
  HVAC: 1400,
  Plumbing: 950,
  Electrical: 850,
  Roofing: 5000,
  Landscaping: 700,
  Other: 1000,
};

// Share of inbound calls that go unanswered (band midpoint).
const MISSED_CALL_RATE: Record<string, number> = {
  '< 10%': 0.065,
  '10–25%': 0.175,
  '25–40%': 0.325,
  '40–60%': 0.5,
  '60%+': 0.6,
};

// Share of annual sales still sitting in unsold or unfollowed estimates.
const FOLLOW_UP_LOSS_RATE: Record<string, number> = {
  'Documented follow-up sequence': 0.02,
  'Several personal follow-ups': 0.04,
  'One follow-up': 0.07,
  Inconsistent: 0.09,
  'No follow-up': 0.12,
};

// Share of past customers who could be re-engaged in a year.
const REACTIVATION_RATE: Record<string, number> = {
  'Regular campaigns': 0.005,
  'Occasional reminders': 0.01,
  'Manual outreach': 0.015,
  'Mostly wait for return': 0.025,
  'No usable customer list': 0,
};

function lookup(map: Record<string, number>, key: string | undefined): number | null {
  if (!key) return null;
  return Object.prototype.hasOwnProperty.call(map, key) ? map[key] : null;
}

const roundTo = (value: number) => Math.max(0, Math.round(value / 100) * 100);
const money = (value: number) => `$${Math.round(value).toLocaleString('en-US')}`;

export interface Lever {
  id: 'missed_calls' | 'unsold_estimates' | 'past_customers';
  title: string;
  detail: string;
  /** Gross profit recoverable per year, modelled midpoint. */
  profitMid: number;
}

export interface HiddenProfitModelResult extends HiddenProfitEstimate {
  modeled: boolean;
  modelVersion: string;
  primaryLeverId: Lever['id'] | null;
  primaryLeverProfit: number;
  /** Human-readable inputs the number was built from — printed on the report. */
  inputsUsed: string[];
  /** Reasons a lever could not be modelled, when any. */
  unmodelled: string[];
}

const UNMODELLED: HiddenProfitModelResult = {
  annualLow: 0,
  annualHigh: 0,
  confidenceLabel: 'Not modelled — answer the revenue and call questions and this becomes a range.',
  breakdown: [],
  modeled: false,
  modelVersion: MODEL_VERSION,
  primaryLeverId: null,
  primaryLeverProfit: 0,
  inputsUsed: [],
  unmodelled: ['no modellable answers'],
};

/**
 * Model the annual hidden profit from the live questionnaire answers.
 * Returns `modeled: false` with zeros rather than inventing a number when the
 * two inputs every lever needs — revenue band and industry — are absent.
 */
export function calculateHiddenProfitEstimateV2(answers: Record<string, string>): HiddenProfitModelResult {
  const revenue = lookup(REVENUE_MIDPOINTS, answers.annualRevenue);
  const ticket = lookup(AVERAGE_TICKET_BY_INDUSTRY, answers.industry);
  if (revenue === null || ticket === null) return UNMODELLED;

  const { grossMargin, missedCallRecoverableShare, followUpRecoverableShare, pastCustomerYearsOnFile, rangeSpread } = MODEL_ASSUMPTIONS;
  const inputsUsed: string[] = [`Annual revenue: ${answers.annualRevenue} (modelled at ${money(revenue)})`, `Average job value: ${money(ticket)} (${answers.industry} average)`];
  const unmodelled: string[] = [];
  const levers: Lever[] = [];

  const missedRate = lookup(MISSED_CALL_RATE, answers.missedCallsPercent);
  if (missedRate !== null) {
    inputsUsed.push(`Calls not handled: ${answers.missedCallsPercent} of inbound calls`);
    levers.push({
      id: 'missed_calls',
      title: 'Calls that never became a job',
      detail: `Answered calls, at ${pct(missedCallRecoverableShare)} recovered, is the fastest revenue you can still collect this month.`,
      profitMid: revenue * missedRate * missedCallRecoverableShare * grossMargin,
    });
  } else if (answers.missedCallsPercent !== undefined) {
    unmodelled.push('calls not handled');
  }

  const followUpRate = lookup(FOLLOW_UP_LOSS_RATE, answers.estimateFollowUp);
  if (followUpRate !== null) {
    inputsUsed.push(`Estimate follow-up: ${answers.estimateFollowUp}`);
    levers.push({
      id: 'unsold_estimates',
      title: 'Estimates that went quiet',
      detail: `Unfollowed estimates, at ${pct(followUpRecoverableShare)} recovered, convert without any new marketing spend.`,
      profitMid: revenue * followUpRate * followUpRecoverableShare * grossMargin,
    });
  } else if (answers.estimateFollowUp !== undefined) {
    unmodelled.push('estimate follow-up');
  }

  const reactivationRate = lookup(REACTIVATION_RATE, answers.pastCustomerOutreach);
  if (reactivationRate !== null && reactivationRate > 0) {
    const customers = Math.round((revenue / ticket) * pastCustomerYearsOnFile);
    inputsUsed.push(`Past customers: ${answers.pastCustomerOutreach} (about ${customers.toLocaleString('en-US')} on file)`);
    levers.push({
      id: 'past_customers',
      title: 'Past customers who have gone quiet',
      detail: 'Past customers already trust you, so a re-engagement campaign is the cheapest booked work available.',
      profitMid: customers * reactivationRate * ticket * grossMargin,
    });
  } else if (answers.pastCustomerOutreach === 'No usable customer list') {
    inputsUsed.push('Past customers: no usable customer list — reactivation not modelled');
    unmodelled.push('past-customer reactivation (no usable list)');
  } else if (answers.pastCustomerOutreach !== undefined) {
    unmodelled.push('past customers');
  }

  if (levers.length === 0) {
    return { ...UNMODELLED, unmodelled, inputsUsed };
  }

  const sorted = [...levers].sort((a, b) => b.profitMid - a.profitMid);
  const total = levers.reduce((sum, lever) => sum + lever.profitMid, 0);
  const breakdown: ProfitBreakdownItem[] = sorted.map((lever) => ({
    id: lever.id,
    title: lever.title,
    amountLow: roundTo(lever.profitMid * (1 - rangeSpread)),
    amountHigh: roundTo(lever.profitMid * (1 + rangeSpread)),
    detail: lever.detail,
  }));

  const primary = sorted[0];
  return {
    annualLow: roundTo(total * (1 - rangeSpread)),
    annualHigh: roundTo(total * (1 + rangeSpread)),
    confidenceLabel: `Modelled from the answers you gave. ${ASSUMPTION_COPY.grossMargin}; ${ASSUMPTION_COPY.rangeSpread}.`,
    breakdown,
    modeled: true,
    modelVersion: MODEL_VERSION,
    primaryLeverId: primary.id,
    primaryLeverProfit: roundTo(primary.profitMid),
    inputsUsed,
    unmodelled,
  };
}

/** The single biggest lever, for the headline. Falls back to the total. */
export function primaryLeverRange(result: HiddenProfitModelResult): { title: string; low: number; high: number } | null {
  if (!result.modeled) return null;
  const top = result.breakdown[0];
  return top ? { title: top.title, low: top.amountLow, high: top.amountHigh } : null;
}

// The mission follows the evidence: the lever carrying the most modeled profit
// names the next move. Using only mission strings already authored in
// goalAssessmentScoring keeps this from inventing new customer copy.
export const MISSION_BY_LEVER: Record<string, string> = {
  missed_calls: 'Missed-call and response recovery',
  unsold_estimates: 'Estimate follow-up and customer reactivation',
  past_customers: 'Estimate follow-up and customer reactivation',
};

export function missionForLever(result: HiddenProfitModelResult, fallback: string): string {
  if (!result.modeled || !result.primaryLeverId) return fallback;
  return MISSION_BY_LEVER[result.primaryLeverId] ?? fallback;
}

export type ArchivedEstimate = {
  low?: number;
  high?: number;
  label?: string;
  breakdown?: { id: string; title: string; amountLow: number; amountHigh: number; detail: string }[];
  model?: string;
  archivedAt?: string;
};

/**
 * The archived estimate wins over a fresh computation. A report someone already
 * forwarded must not change its figure because the model was tuned later;
 * recomputing only fills records that predate estimate archiving.
 */
export function withArchivedEstimate(recomputed: HiddenProfitModelResult, archived?: ArchivedEstimate | null): HiddenProfitModelResult {
  if (!archived || typeof archived.high !== 'number') return recomputed;
  const breakdown = Array.isArray(archived.breakdown) && archived.breakdown.length ? archived.breakdown : recomputed.breakdown;
  const high = Number(archived.high) || 0;
  return {
    ...recomputed,
    annualLow: Number(archived.low) || 0,
    annualHigh: high,
    confidenceLabel: archived.label || recomputed.confidenceLabel,
    breakdown,
    modeled: high > 0,
    modelVersion: archived.model || recomputed.modelVersion,
    primaryLeverId: (breakdown[0]?.id as HiddenProfitModelResult['primaryLeverId']) ?? recomputed.primaryLeverId,
  };
}
