import type { HiddenProfitAssumptions, HiddenProfitEstimate, ProfitBreakdownItem } from './scoreUtils';

const INDUSTRY_TICKETS: Record<string, number> = { HVAC: 1400, Plumbing: 950, Electrical: 850, Roofing: 5000, Landscaping: 700, 'General Contracting': 3500, Other: 1000 };
const REVENUE_MIDPOINTS: Record<string, number> = { '< $500k': 350000, '$500k – $1M': 750000, '$1M – $3M': 2000000, '$3M – $5M': 4000000, '$5M+': 6500000 };
const CUSTOMER_MIDPOINTS: Record<string, number> = { '< 500': 250, '500 – 2,000': 1250, '2,000 – 5,000': 3500, '5,000+': 6500 };
const MISSED_CALL_RATES: Record<string, number> = { '< 10%': 0.065, '10–25%': 0.14, '25–40%': 0.23, '40–60%': 0.34, '60%+': 0.475 };
const FOLLOW_UP_RATES: Record<string, number> = { 'No real process': 0.11, 'Sometimes, but not consistent': 0.07, 'Yes, every quote gets multiple follow-ups': 0.02 };
const REACTIVATION_RATES: Record<string, number> = { 'Not really': 0.03, 'Yes, once a year or less': 0.015, 'Yes, multiple times a year': 0.005 };

export function getEditableAssumptionDefaults(answers: Record<string, string>): HiddenProfitAssumptions {
  return {
    annualRevenue: REVENUE_MIDPOINTS[answers.revenueRange] ?? 1000000,
    averageTicket: INDUSTRY_TICKETS[answers.industry] ?? 1000,
    avgLeadsPerMonth: Number.parseInt(answers.avgLeadsPerMonth, 10) || 0,
    missedCallRate: MISSED_CALL_RATES[answers.missedCallsPercent] ?? 0.12,
    followUpRecoveryRate: FOLLOW_UP_RATES[answers.estimateFollowUp] ?? 0.05,
    pastCustomerCount: CUSTOMER_MIDPOINTS[answers.pastCustomerCount] ?? 0,
    reactivationRate: REACTIVATION_RATES[answers.pastCustomerOutreach] ?? 0.01,
  };
}

function rounded(value: number): number { return Math.max(0, Math.round(value / 100) * 100); }

export function calculateEditableHiddenProfitEstimate(assumptions: HiddenProfitAssumptions): HiddenProfitEstimate {
  const annualLeads = Math.max(0, assumptions.avgLeadsPerMonth) * 12;
  const ticket = Math.max(0, assumptions.averageTicket);
  const missedLow = rounded(annualLeads * assumptions.missedCallRate * ticket * 0.35);
  const missedHigh = rounded(annualLeads * assumptions.missedCallRate * ticket * 0.5);
  const followLow = rounded(annualLeads * assumptions.followUpRecoveryRate * ticket * 0.8);
  const followHigh = rounded(annualLeads * assumptions.followUpRecoveryRate * ticket * 1.2);
  const reactLow = rounded(assumptions.pastCustomerCount * assumptions.reactivationRate * ticket * 0.8);
  const reactHigh = rounded(assumptions.pastCustomerCount * assumptions.reactivationRate * ticket * 1.2);
  const breakdown: ProfitBreakdownItem[] = [
    { id: 'cash_boost', title: 'Follow-up + reactivation opportunity', amountLow: followLow + reactLow, amountHigh: followHigh + reactHigh, detail: 'Modeled opportunity from unsold estimates and past customers not being consistently re-engaged.' },
    { id: 'ai_reception', title: 'Missed-call opportunity', amountLow: missedLow, amountHigh: missedHigh, detail: 'Modeled opportunity from calls that reach voicemail or go unanswered.' },
    { id: 'data_room', title: 'Operating leverage opportunity', amountLow: rounded(Math.max(0, assumptions.annualRevenue) * 0.01), amountHigh: rounded(Math.max(0, assumptions.annualRevenue) * 0.025), detail: 'Modeled value of cleaner visibility and operating systems; not counted as collected revenue.' },
  ].sort((a, b) => b.amountHigh - a.amountHigh);
  const answeredFields = [assumptions.annualRevenue, assumptions.averageTicket, assumptions.avgLeadsPerMonth, assumptions.missedCallRate, assumptions.followUpRecoveryRate, assumptions.pastCustomerCount, assumptions.reactivationRate].filter((value) => Number.isFinite(value)).length;
  return { annualLow: breakdown.reduce((sum, item) => sum + item.amountLow, 0), annualHigh: breakdown.reduce((sum, item) => sum + item.amountHigh, 0), confidenceLabel: answeredFields === 7 ? 'Modeled estimate using your editable assumptions; not verified revenue or a guarantee.' : 'Preliminary modeled estimate; refine the assumptions or review them live.', breakdown };
}
