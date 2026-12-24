// ── Offer routing — §5 of the ratified ladder, rules 1–13 in order ──────────
// Ratified 2026-12-24 (C27). First match wins. This replaces "pick the weakest
// category" with the ordered table, which is what makes the assessment route a
// prospect to one offer instead of offering a menu.
//
// Data honesty: a rule that needs a fact the quiz does not collect cannot fire.
// It records a data gap instead, so the reason a rule was skipped is visible
// rather than replaced by an invented value.

import type { AssessmentGoal } from './assessmentQuestions';

// Ratified 2026-12-24 (C27): 02_Decisions/2026-12-19 Decision - Offer ladder
// reconciled to the assessment (D11, D13).md
// Every page, proposal and routing decision reads from this file. A price or a
// name that appears anywhere else is a defect.

export type OfferId =
  | 'no_offer'
  | 'checkup'
  | 'reactivation_test'
  | 'sprint'
  | 'magnet'
  | 'insurance'
  | 'engine'
  | 'dominator'
  | 'unsold_estimates'
  | 'legacy_readiness'
  | 'legacy_accelerator'
  | 'legacy_growth';

export type OfferKind = 'free' | 'one_time' | 'monthly' | 'commission' | 'none';

export interface Offer {
  id: OfferId;
  row: number;              // §4 row number
  name: string;
  kind: OfferKind;
  priceLabel: string;       // the only price string allowed to reach a page
  priceUsd: number | null;
  percentOfCollected: number | null;
  trigger: string;          // §4 "fires when"
  track: 'recovery' | 'freedom' | 'front_door' | 'none';
}

export const OFFERS: Offer[] = [
  { id: 'checkup', row: 0, name: 'Hidden Profit Check-Up', kind: 'free', priceLabel: 'Free', priceUsd: 0, percentOfCollected: null, trigger: 'always — the front door', track: 'front_door' },
  { id: 'reactivation_test', row: 1, name: 'Reactivation Test', kind: 'one_time', priceLabel: '$500 · 500 records · 30 days', priceUsd: 500, percentOfCollected: null, trigger: 'monetization under 60 and a database of 500 or more', track: 'recovery' },
  { id: 'sprint', row: 2, name: 'Recovery Sprint', kind: 'one_time', priceLabel: '$3,500 · two weeks', priceUsd: 3500, percentOfCollected: null, trigger: 'conversion under 60 and revenue of $1M or more', track: 'recovery' },
  { id: 'magnet', row: 3, name: 'Local Market Magnet', kind: 'monthly', priceLabel: '$497/mo', priceUsd: 497, percentOfCollected: null, trigger: 'acquisition under 60', track: 'recovery' },
  { id: 'insurance', row: 4, name: 'Opportunity Insurance', kind: 'monthly', priceLabel: '$697/mo', priceUsd: 697, percentOfCollected: null, trigger: 'conversion under 60', track: 'recovery' },
  { id: 'engine', row: 5, name: 'Hidden Revenue Engine', kind: 'monthly', priceLabel: '$997/mo', priceUsd: 997, percentOfCollected: null, trigger: 'monetization under 60', track: 'recovery' },
  { id: 'dominator', row: 6, name: 'Local Market Dominator', kind: 'monthly', priceLabel: '$1,997/mo', priceUsd: 1997, percentOfCollected: null, trigger: 'two or more categories under 60, revenue $3M+, and capacity', track: 'recovery' },
  { id: 'unsold_estimates', row: 7, name: 'Unsold-estimate recovery', kind: 'commission', priceLabel: '15% of collected · 90-day window', priceUsd: null, percentOfCollected: 15, trigger: '50 or more open estimates and a ticket of $4,000 or more', track: 'recovery' },
  { id: 'legacy_readiness', row: 8, name: 'Legacy Readiness Score', kind: 'free', priceLabel: 'Free', priceUsd: 0, percentOfCollected: null, trigger: 'business freedom branch', track: 'freedom' },
  { id: 'legacy_accelerator', row: 9, name: 'Legacy Accelerator 90', kind: 'one_time', priceLabel: '$7,500 · 90 days', priceUsd: 7500, percentOfCollected: null, trigger: 'freedom score under 45, or two of owner dependence, documentation, records under 60', track: 'freedom' },
  { id: 'legacy_growth', row: 10, name: 'Legacy Growth Partners', kind: 'monthly', priceLabel: '$2,500/mo', priceUsd: 2500, percentOfCollected: null, trigger: 'after the Accelerator, or an exit timeline of three years or less', track: 'freedom' },
  { id: 'no_offer', row: -1, name: 'No offer', kind: 'none', priceLabel: '', priceUsd: null, percentOfCollected: null, trigger: 'all categories 80+, incomplete answers, or monetization weak with no usable database', track: 'none' },
];

const BY_ID = new Map<OfferId, Offer>(OFFERS.map((o) => [o.id, o]));

export function offerById(id: OfferId): Offer {
  return BY_ID.get(id) ?? BY_ID.get('no_offer')!;
}

export function offerName(id: string | null | undefined): string {
  if (!id) return '';
  return BY_ID.get(id as OfferId)?.name ?? id;
}

export function offerPriceLabel(id: string | null | undefined): string {
  if (!id) return '';
  return BY_ID.get(id as OfferId)?.priceLabel ?? '';
}

export const ROUTING_VERSION = 'offer-routing-v1';

const LOW = 60;
const HEALTHY = 80;

export type DatabaseEvidence = 'none' | 'under_500' | 'at_least_500' | 'unknown';

// The count question's answer is the only direct evidence of list size. §5 rule 7
// needs 500 or more; rule 8 covers anything smaller, including nothing at all.
const COUNT_TO_EVIDENCE: Record<string, DatabaseEvidence> = {
  'None I could use': 'none',
  'Under 500': 'under_500',
  '500–1,500': 'at_least_500',
  '1,500–5,000': 'at_least_500',
  'Over 5,000': 'at_least_500',
};

// Rule 10's two inputs. Bands map to their floor, so a band only clears a
// threshold when every answer inside it would clear it: "10–50" cannot satisfy
// "50 or more", and "$1,500–$4,000" cannot satisfy "$4,000 or more".
const OPEN_ESTIMATE_FLOOR: Record<string, number> = {
  'None right now': 0,
  'Under 10': 0,
  '10–50': 10,
  '50–150': 50,
  'Over 150': 150,
};

const TICKET_FLOOR: Record<string, number> = {
  'Under $500': 0,
  '$500–$1,500': 500,
  '$1,500–$4,000': 1500,
  '$4,000–$10,000': 4000,
  'Over $10,000': 10000,
};

export function openEstimatesFromAnswer(answer: string | undefined): number | null {
  if (!answer) return null;
  return OPEN_ESTIMATE_FLOOR[answer] ?? null;
}

export function avgTicketFromAnswer(answer: string | undefined): number | null {
  if (!answer) return null;
  return TICKET_FLOOR[answer] ?? null;
}

export function databaseEvidenceFromCountAnswer(answer: string | undefined): DatabaseEvidence {
  if (!answer) return 'unknown';
  return COUNT_TO_EVIDENCE[answer] ?? 'unknown';
}

export interface CategoryScores {
  acquisition: number | null;
  conversion: number | null;
  monetization: number | null;
}

export interface RoutingInput {
  goal: AssessmentGoal;
  categories?: CategoryScores | null;
  completeness?: string;
  annualRevenue?: string;
  capacityConfirmed?: boolean;
  /** From the answers, not from an invented count. See databaseEvidenceFromAnswer. */
  databaseEvidence?: DatabaseEvidence;
  openEstimates?: number | null;
  avgTicket?: number | null;
  freedomScore?: number | null;
  /** Years until the owner wants out. Not collected today. */
  exitTimelineYears?: number | null;
}

export type RouteNextAction = 'book_strategy_session' | 'manual_review' | 'educational_nurture' | 'no_offer';

export interface OfferRoute {
  version: string;
  rule: number;                 // the §5 rule that fired; 0 when nothing did
  offer: OfferId;
  followOn: OfferId | null;     // the next rung the ladder names, when it names one
  name: string;
  priceLabel: string;
  nextAction: RouteNextAction;
  rationale: string;
  dataGaps: string[];
  catalog: Offer;
}

// Lower bound of each revenue band, in dollars. Unknown bands return null and
// the revenue-gated rules record a gap rather than guessing.
const REVENUE_FLOOR: Record<string, number> = {
  'Under $500k': 0,
  '$500k–$1M': 500_000,
  '$1M–$3M': 1_000_000,
  '$3M–$5M': 3_000_000,
  '$5M–$10M': 5_000_000,
  '$10M+': 10_000_000,
};

export function revenueFloor(band: string | undefined): number | null {
  if (!band) return null;
  return REVENUE_FLOOR[band] ?? null;
}

// "No usable customer list" is evidence of no database. "Regular campaigns" is
// evidence of a list being worked at volume. Everything else is left unknown —
// the quiz does not ask how many past customers there are.
export function databaseEvidenceFromAnswer(answer: string | undefined): DatabaseEvidence {
  if (answer === 'No usable customer list') return 'none';
  if (answer === 'Regular campaigns') return 'at_least_500';
  return 'unknown';
}

function route(input: RoutingInput): OfferRoute {
  const gaps: string[] = [];
  const make = (
    rule: number,
    offer: OfferId,
    nextAction: RouteNextAction,
    rationale: string,
    followOn: OfferId | null = null,
  ): OfferRoute => {
    const catalog = offerById(offer);
    return {
      version: ROUTING_VERSION,
      rule,
      offer,
      followOn,
      name: catalog.name,
      priceLabel: catalog.priceLabel,
      nextAction,
      rationale,
      dataGaps: gaps,
      catalog,
    };
  };

  // ── Freedom track ────────────────────────────────────────────────────────
  // Evaluated first: a freedom respondent has no PD-2.0 categories, so none of
  // the recovery rules can be answered for them.
  if (input.goal === 'business_freedom') {
    const score = input.freedomScore;
    if (score === null || score === undefined) {
      gaps.push('business freedom score');
      return make(0, 'no_offer', 'manual_review', 'The freedom branch produced no score, so no rung can be selected.');
    }
    if (score < 45) {
      return make(11, 'legacy_accelerator', 'book_strategy_session', `Freedom score ${score} is under 45 — the business depends on you more than it should.`);
    }
    if (score < 65) {
      return make(12, 'legacy_accelerator', 'book_strategy_session', `Freedom score ${score} sits in the 45–64 band: build first, then decide on a continuing partnership.`, 'legacy_growth');
    }
    if (input.exitTimelineYears === null || input.exitTimelineYears === undefined) {
      gaps.push('exit timeline');
      return make(0, 'no_offer', 'educational_nurture', `Freedom score ${score} is healthy, and the quiz does not ask when you want out — no offer without that answer.`);
    }
    if (input.exitTimelineYears <= 3) {
      return make(13, 'legacy_growth', 'book_strategy_session', `Freedom score ${score} is healthy with an exit inside ${input.exitTimelineYears} years.`);
    }
    return make(0, 'no_offer', 'educational_nurture', `Freedom score ${score} is healthy and the exit is more than three years out — no offer.`);
  }

  // ── Recovery track, rules 1–10 in order ──────────────────────────────────
  const cats = input.categories ?? null;
  const known = cats && cats.acquisition !== null && cats.conversion !== null && cats.monetization !== null;

  // 2 before 1: an incomplete score is not a healthy business, it is an unanswered one.
  if (!known || input.completeness === 'provisional') {
    if (!cats) gaps.push('category scores');
    else {
      if (cats.acquisition === null) gaps.push('acquisition answers');
      if (cats.conversion === null) gaps.push('conversion answers');
      if (cats.monetization === null) gaps.push('monetization answers');
    }
    return make(2, 'no_offer', 'manual_review', 'Answers are incomplete, so no category can be trusted to route on.');
  }

  const acquisition = cats!.acquisition as number;
  const conversion = cats!.conversion as number;
  const monetization = cats!.monetization as number;
  const lows = [acquisition, conversion, monetization].filter((s) => s < LOW).length;
  const revenue = revenueFloor(input.annualRevenue);
  if (revenue === null) gaps.push('annual revenue band');

  // 1
  if (acquisition >= HEALTHY && conversion >= HEALTHY && monetization >= HEALTHY) {
    return make(1, 'no_offer', 'educational_nurture', 'All three categories score 80 or better — there is nothing to sell this business today.');
  }

  // 3
  if (lows >= 2 && revenue !== null && revenue >= 3_000_000 && input.capacityConfirmed === true) {
    return make(3, 'dominator', 'book_strategy_session', `${lows} categories under 60, revenue above $3M and capacity to carry the work.`);
  }

  // 4
  if (lows >= 2 && revenue !== null && revenue < 3_000_000) {
    return make(4, 'sprint', 'book_strategy_session', `${lows} categories under 60 and revenue below $3M — fix the leak before selling maintenance.`, 'insurance');
  }

  // 5
  if (conversion < LOW && revenue !== null && revenue >= 1_000_000) {
    return make(5, 'sprint', 'book_strategy_session', `Conversion is ${conversion} on revenue of $1M or more — the build comes first.`, 'insurance');
  }

  // 6
  if (conversion < LOW && revenue !== null && revenue < 1_000_000) {
    return make(6, 'insurance', 'book_strategy_session', `Conversion is ${conversion} on revenue under $1M — captured demand, not a rebuild.`);
  }

  // 7 and 8 both need the database evidence.
  if (monetization < LOW) {
    const db = input.databaseEvidence ?? 'unknown';
    if (db === 'at_least_500') {
      return make(7, 'reactivation_test', 'book_strategy_session', `Monetization is ${monetization} and the list is being worked at volume — test it at 500 records.`, 'engine');
    }
    if (db === 'none' || db === 'under_500') {
      return make(
        8,
        'no_offer',
        'educational_nurture',
        db === 'none'
          ? 'Monetization is weak but there is no usable customer list, so no outreach can run.'
          : 'Monetization is weak but the list is under 500 contacts, where a reactivation test cannot prove anything.',
      );
    }
    gaps.push('database size');
  }

  // 9 — acquisition alone.
  if (acquisition < LOW && conversion >= LOW && monetization >= LOW) {
    return make(9, 'magnet', 'book_strategy_session', `Acquisition is ${acquisition} and it is the only category under 60.`);
  }

  // 10
  if ((input.openEstimates ?? 0) >= 50 && (input.avgTicket ?? 0) >= 4_000) {
    return make(10, 'unsold_estimates', 'book_strategy_session', `${input.openEstimates} open estimates at a ${input.avgTicket} ticket — a commission on what is collected.`);
  }
  if (input.openEstimates === null || input.openEstimates === undefined) gaps.push('open estimate count');
  if (input.avgTicket === null || input.avgTicket === undefined) gaps.push('average ticket');

  return make(0, 'no_offer', 'manual_review', 'Weaknesses are present but no rung of the ladder matches this profile with the answers given.');
}

export function routeOffer(input: RoutingInput): OfferRoute {
  return route(input);
}
