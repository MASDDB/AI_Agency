// Qualification Tiering — Classifies customers as A, B, or C based on answers
// A-tier: High revenue, clear exit intent, large customer base, significant leaks
// B-tier: Mid revenue, some gaps, potential buyer-readiness
// C-tier: Lower revenue, early-stage, primarily profit-focused

import type { DollarEstimates } from './scoreUtils';

export type QualificationTier = 'A' | 'B' | 'C';

export interface QualificationResult {
  tier: QualificationTier;
  label: string;
  description: string;
 reasons: string[];
  priorityScore: number; // 0-100, higher = more qualified
}

const REVENUE_MIDPOINT_MAP: Record<string, number> = {
  '< $500k': 350,
  '$500k – $1M': 750,
  '$1M – $3M': 2000,
  '$3M – $5M': 4000,
  '$5M+': 7000,
};

const EXIT_TIMELINE_PRIORITY: Record<string, number> = {
  'Within 1 year': 95,
  '1–3 years': 85,
  '3–5 years': 60,
  '5+ years / not sure': 30,
};

/**
 * Determine customer qualification tier based on quiz answers and dollar estimates.
 */
export function calculateQualification(
  answers: Record<string, string>,
  dollarEstimates: DollarEstimates
): QualificationResult {
  const reasons: string[] = [];
  let priorityScore = 0;

  // Revenue signal (max 30 points)
  const revenueMidpoint = REVENUE_MIDPOINT_MAP[answers.revenueRange] ?? 350;
  if (revenueMidpoint >= 4000) {
    priorityScore += 30;
    reasons.push('Revenue exceeds $3M');
  } else if (revenueMidpoint >= 2000) {
    priorityScore += 22;
    reasons.push('Revenue in $1M–$3M range');
  } else if (revenueMidpoint >= 750) {
    priorityScore += 14;
    reasons.push('Revenue in $500k–$1M range');
  } else {
    priorityScore += 5;
  }

  // Exit timeline signal (max 25 points)
  const exitPriority = EXIT_TIMELINE_PRIORITY[answers.exitTimeline] ?? 30;
  priorityScore += Math.round(exitPriority * 0.25);
  if (answers.exitTimeline === 'Within 1 year' || answers.exitTimeline === '1–3 years') {
    reasons.push(`Exit timeline: ${answers.exitTimeline}`);
  }

  // Hidden profit estimate signal (max 25 points)
  const maxProfit = dollarEstimates.totalHiddenProfit.max;
  if (maxProfit >= 100000) {
    priorityScore += 25;
    reasons.push(`Estimated $${Math.round(maxProfit / 1000)}K+ in annual recoverable profit`);
  } else if (maxProfit >= 50000) {
    priorityScore += 18;
    reasons.push(`Estimated $${Math.round(maxProfit / 1000)}K+ in annual recoverable profit`);
  } else if (maxProfit >= 20000) {
    priorityScore += 10;
  } else {
    priorityScore += 3;
  }

  // Owner dependence signal (max 10 points)
  if (answers.ownerDependence === 'The business depends heavily on me' || 
      answers.ownerDependence === 'I am needed every day') {
    priorityScore += 10;
    reasons.push('High owner dependence — strong need for systems');
  } else if (answers.ownerDependence === 'I am needed most days') {
    priorityScore += 6;
  } else {
    priorityScore += 2;
  }

  // Past customer database size (max 10 points)
  if (answers.pastCustomerCount === '5,000+') {
    priorityScore += 10;
    reasons.push('Large customer database (5,000+) — high reactivation potential');
  } else if (answers.pastCustomerCount === '2,000 – 5,000') {
    priorityScore += 7;
    reasons.push('Substantial customer database (2,000–5,000)');
  } else if (answers.pastCustomerCount === '500 – 2,000') {
    priorityScore += 4;
  } else {
    priorityScore += 1;
  }

  // Determine tier
  let tier: QualificationTier;
  let label: string;
  let description: string;

  if (priorityScore >= 70) {
    tier = 'A';
    label = 'Priority customer';
    description = 'High-fit prospect with significant recoverable profit, clear timeline, and strong systems needs. Fast-track to booking.';
  } else if (priorityScore >= 40) {
    tier = 'B';
    label = 'Qualified customer';
    description = 'Good fit with real opportunities. Worth a conversation to explore fit and timeline.';
  } else {
    tier = 'C';
    label = 'Nurture customer';
    description = 'Early-stage or smaller opportunity. Share resources and keep in nurture sequence.';
  }

  return { tier, label, description, reasons, priorityScore };
}