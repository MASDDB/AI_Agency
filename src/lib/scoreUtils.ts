// Types

export interface MissionMetadata {
  id: string;
  label: string;
  description: string;
  route: string;
}

export interface MissionMetadataMap {
  [key: string]: MissionMetadata;
}

export interface ProfitBreakdownItem {
  id: string;
  title: string;
  amountLow: number;
  amountHigh: number;
  detail: string;
}

export interface HiddenProfitEstimate {
  annualLow: number;
  annualHigh: number;
  confidenceLabel: string;
  breakdown: ProfitBreakdownItem[];
}

export interface HiddenProfitAssumptions {
  annualRevenue: number;
  averageTicket: number;
  avgLeadsPerMonth: number;
  missedCallRate: number;
  followUpRecoveryRate: number;
  pastCustomerCount: number;
  reactivationRate: number;
}

export interface PrimaryLeak {
  id: string;
  title: string;
  annualLow: number;
  annualHigh: number;
  detail: string;
}

export interface RecommendedMission {
  id: string;
  label: string;
  description: string;
  score: number;
  why: string;
  route: string;
}

export interface MissionScores {
  [key: string]: number;
  cash_boost: number;
  ai_reception: number;
  reviews_reputation: number;
  data_room: number;
}

export interface ScoreStatus {
  label: string;
  color: 'green' | 'yellow' | 'red';
}

export interface DollarEstimates {
  missedCallLoss: number;
  followUpLoss: number;
  reactivationOpp: { min: number; max: number };
  exitValueHaircut: number;
  totalHiddenProfit: { min: number; max: number };
}

// Constants

export const MISSION_METADATA: MissionMetadataMap = {
  cash_boost: {
    id: 'cash_boost',
    label: 'Cash-Boost Mission (Past Customer Reactivation)',
    description: 'Turn your past customers into fast booked jobs and cash in the next 30 days with outbound texts and follow-ups.',
    route: '/cash-boost'
  },
  ai_reception: {
    id: 'ai_reception',
    label: 'Missed Call Recovery Mission',
    description: 'Stop losing jobs to voicemail. Every call gets answered, qualified, and booked, including the ones that arrive after hours.',
    route: '#'
  },
  reviews_reputation: {
    id: 'reviews_reputation',
    label: 'Review & Reputation Mission',
    description: 'Ask happy customers for Google reviews automatically so buyers and new customers see steady social proof.',
    route: '#'
  },
  data_room: {
    id: 'data_room',
    label: 'Buyer-Ready Data Room Mission',
    description: "Get your financials, contracts, and key documents organized in one place so you're ready for a buyer or bank anytime.",
    route: '#'
  }
};

const AVERAGE_TICKET_BY_INDUSTRY: Record<string, number> = {
  HVAC: 1400,
  Plumbing: 950,
  Electrical: 850,
  Roofing: 5000,
  Landscaping: 700,
  'General Contracting': 3500,
  Other: 1000,
};

const REVENUE_RANGE_MIDPOINTS: Record<string, number> = {
  '< $500k': 350000,
  '$500k – $1M': 750000,
  '$1M – $3M': 2000000,
  '$3M – $5M': 4000000,
  '$5M+': 6500000,
};

const PAST_CUSTOMER_MIDPOINTS: Record<string, number> = {
  '< 500': 250,
  '500 – 2,000': 1250,
  '2,000 – 5,000': 3500,
  '5,000+': 6500,
};

const MISSED_CALL_RATE_RANGES: Record<string, [number, number]> = {
  '< 10%': [0.04, 0.09],
  '10–25%': [0.10, 0.18],
  '25–40%': [0.18, 0.28],
  '40–60%': [0.28, 0.4],
  '60%+': [0.4, 0.55],
};

const FOLLOW_UP_RECOVERY_RATES: Record<string, [number, number]> = {
  'Yes, every quote gets multiple follow-ups': [0.01, 0.03],
  'Sometimes, but not consistent': [0.05, 0.09],
  'No real process': [0.08, 0.14],
};

const REACTIVATION_RATES: Record<string, [number, number]> = {
  'Yes, multiple times a year': [0.002, 0.008],
  'Yes, once a year or less': [0.01, 0.02],
  'Not really': [0.02, 0.04],
};

// Scoring functions

export function calculateAiReadinessScore(answers: Record<string, string>): number {
  let totalPoints = 0;
  let maxPoints = 0;

  if (answers.avgLeadsPerMonth !== undefined && answers.avgLeadsPerMonth !== '') {
    const leads = parseInt(answers.avgLeadsPerMonth) || 0;
    if (leads >= 100) {
      totalPoints += 4;
    } else if (leads >= 50) {
      totalPoints += 3;
    } else if (leads >= 20) {
      totalPoints += 2;
    } else if (leads >= 10) {
      totalPoints += 1;
    }
    maxPoints += 4;
  }

  if (answers.phoneAnswering) {
    const scores: Record<string, number> = {
      'Answering service': 4,
      'Call center / answering service': 3,
      'Office staff / dispatcher': 2,
      'Owner / family member': 1
    };
    totalPoints += scores[answers.phoneAnswering] || 0;
    maxPoints += 4;
  }

  if (answers.missedCallsPercent) {
    const scores: Record<string, number> = {
      '< 10%': 4,
      '10–25%': 3,
      '25–40%': 2,
      '40–60%': 1,
      '60%+': 0
    };
    totalPoints += scores[answers.missedCallsPercent] || 0;
    maxPoints += 4;
  }

  if (answers.leadTracking) {
    const scores: Record<string, number> = {
      'Yes': 4,
      'Sort of': 2,
      'No': 0
    };
    totalPoints += scores[answers.leadTracking] || 0;
    maxPoints += 4;
  }

  if (answers.estimateFollowUp) {
    const scores: Record<string, number> = {
      'Yes, every quote gets multiple follow-ups': 4,
      'Sometimes, but not consistent': 2,
      'No real process': 0
    };
    totalPoints += scores[answers.estimateFollowUp] || 0;
    maxPoints += 4;
  }

  if (answers.pastCustomerOutreach) {
    const scores: Record<string, number> = {
      'Yes, multiple times a year': 4,
      'Yes, once a year or less': 2,
      'Not really': 0
    };
    totalPoints += scores[answers.pastCustomerOutreach] || 0;
    maxPoints += 4;
  }

  if (answers.pastCustomerCount) {
    const scores: Record<string, number> = {
      '5,000+': 4,
      '2,000 – 5,000': 3,
      '500 – 2,000': 2,
      '< 500': 1
    };
    totalPoints += scores[answers.pastCustomerCount] || 0;
    maxPoints += 4;
  }

  if (answers.scoreboardAccess) {
    const scores: Record<string, number> = {
      'Yes': 4,
      'Kind of': 2,
      'No': 0
    };
    totalPoints += scores[answers.scoreboardAccess] || 0;
    maxPoints += 4;
  }

  if (maxPoints === 0) return 0;
  return Math.round((totalPoints / maxPoints) * 100);
}

export function calculateExitReadinessScore(answers: Record<string, string>): number {
  let totalPoints = 0;
  let maxPoints = 0;

  if (answers.yearsInBusiness) {
    const scores: Record<string, number> = {
      '15+': 4,
      '7–15': 3,
      '3–7': 2,
      '<3': 1
    };
    totalPoints += scores[answers.yearsInBusiness] || 0;
    maxPoints += 4;
  }

  if (answers.revenueRange) {
    const scores: Record<string, number> = {
      '$5M+': 4,
      '$3M – $5M': 3,
      '$1M – $3M': 2,
      '$500k – $1M': 1,
      '< $500k': 0
    };
    totalPoints += scores[answers.revenueRange] || 0;
    maxPoints += 4;
  }

  if (answers.scoreboardAccess) {
    const scores: Record<string, number> = {
      'Yes': 4,
      'Kind of': 2,
      'No': 0
    };
    totalPoints += scores[answers.scoreboardAccess] || 0;
    maxPoints += 4;
  }

  if (answers.documentOrganization) {
    const scores: Record<string, number> = {
      'Everything is easy to find': 4,
      "We can find most things, but it's scattered": 2,
      "It's a mess": 0
    };
    totalPoints += scores[answers.documentOrganization] || 0;
    maxPoints += 4;
  }

  if (answers.businessValueClarity) {
    const scores: Record<string, number> = {
      'Very clear': 4,
      'Rough idea': 2,
      'No idea': 0
    };
    totalPoints += scores[answers.businessValueClarity] || 0;
    maxPoints += 4;
  }

  if (answers.exitTimeline) {
    const scores: Record<string, number> = {
      'Within 1 year': 2,
      '1–3 years': 4,
      '3–5 years': 3,
      '5+ years / not sure': 1
    };
    totalPoints += scores[answers.exitTimeline] || 0;
    maxPoints += 4;
  }

  if (maxPoints === 0) return 0;
  return Math.round((totalPoints / maxPoints) * 100);
}

export function scoreCashBoost(answers: Record<string, string>): number {
  let score = 0;

  if (answers.pastCustomerCount) {
    const pastCustomerScores: Record<string, number> = {
      '< 500': 5,
      '500 – 2,000': 15,
      '2,000 – 5,000': 25,
      '5,000+': 35
    };
    score += pastCustomerScores[answers.pastCustomerCount] || 0;
  }

  if (answers.pastCustomerOutreach) {
    const outreachScores: Record<string, number> = {
      'Yes, multiple times a year': 0,
      'Yes, once a year or less': 10,
      'Not really': 25
    };
    score += outreachScores[answers.pastCustomerOutreach] || 0;
  }

  if (answers.estimateFollowUp) {
    const followUpScores: Record<string, number> = {
      'Yes, every quote gets multiple follow-ups': 0,
      'Sometimes, but not consistent': 10,
      'No real process': 20
    };
    score += followUpScores[answers.estimateFollowUp] || 0;
  }

  if (answers.mostImportant) {
    const goalScores: Record<string, number> = {
      'Increase profit in the next 6–12 months': 15,
      'Reduce chaos and get my time back': 5,
      'Get the business ready to sell': 5,
      'Prepare my family / team to take over': 5
    };
    score += goalScores[answers.mostImportant] || 0;
  }

  const leads = parseInt(answers.avgLeadsPerMonth) || 0;
  if (leads >= 100) {
    score += 15;
  } else if (leads >= 50) {
    score += 10;
  } else if (leads >= 20) {
    score += 5;
  }

  return Math.min(score, 100);
}

export function scoreAiReception(answers: Record<string, string>): number {
  let score = 0;

  if (answers.missedCallsPercent) {
    const missedCallsScores: Record<string, number> = {
      '< 10%': 0,
      '10–25%': 10,
      '25–40%': 20,
      '40–60%': 30,
      '60%+': 40
    };
    score += missedCallsScores[answers.missedCallsPercent] || 0;
  }

  if (answers.phoneAnswering) {
    const answeringScores: Record<string, number> = {
      'Owner / family member': 20,
      'Office staff / dispatcher': 10,
      'Call center / answering service': 5,
      'Answering service': 0
    };
    score += answeringScores[answers.phoneAnswering] || 0;
  }

  if (answers.leadTracking) {
    const trackingScores: Record<string, number> = {
      'Yes': 0,
      'Sort of': 5,
      'No': 10
    };
    score += trackingScores[answers.leadTracking] || 0;
  }

  if (answers.mostImportant) {
    const goalScores: Record<string, number> = {
      'Reduce chaos and get my time back': 15,
      'Increase profit in the next 6–12 months': 5,
      'Get the business ready to sell': 5,
      'Prepare my family / team to take over': 5
    };
    score += goalScores[answers.mostImportant] || 0;
  }

  return Math.min(score, 100);
}

export function scoreReviewsReputation(answers: Record<string, string>): number {
  let score = 30;

  if (answers.exitTimeline) {
    const timelineScores: Record<string, number> = {
      'Within 1 year': 20,
      '1–3 years': 15,
      '3–5 years': 10,
      '5+ years / not sure': 5
    };
    score += timelineScores[answers.exitTimeline] || 0;
  }

  if (answers.mostImportant) {
    const goalScores: Record<string, number> = {
      'Get the business ready to sell': 15,
      'Increase profit in the next 6–12 months': 5,
      'Reduce chaos and get my time back': 5,
      'Prepare my family / team to take over': 5
    };
    score += goalScores[answers.mostImportant] || 0;
  }

  if (answers.documentOrganization === "It's a mess") {
    score += 5;
  } else if (answers.documentOrganization === "We can find most things, but it's scattered") {
    score += 5;
  }

  return Math.min(score, 100);
}

export function scoreDataRoom(answers: Record<string, string>): number {
  let score = 0;

  if (answers.documentOrganization) {
    const docsScores: Record<string, number> = {
      'Everything is easy to find': 0,
      "We can find most things, but it's scattered": 20,
      "It's a mess": 35
    };
    score += docsScores[answers.documentOrganization] || 0;
  }

  if (answers.scoreboardAccess) {
    const scoreboardScores: Record<string, number> = {
      'Yes': 0,
      'Kind of': 10,
      'No': 20
    };
    score += scoreboardScores[answers.scoreboardAccess] || 0;
  }

  if (answers.businessValueClarity) {
    const valuationScores: Record<string, number> = {
      'Very clear': 0,
      'Rough idea': 5,
      'No idea': 15
    };
    score += valuationScores[answers.businessValueClarity] || 0;
  }

  if (answers.exitTimeline) {
    const timelineScores: Record<string, number> = {
      'Within 1 year': 20,
      '1–3 years': 15,
      '3–5 years': 10,
      '5+ years / not sure': 5
    };
    score += timelineScores[answers.exitTimeline] || 0;
  }

  if (answers.mostImportant) {
    const goalScores: Record<string, number> = {
      'Get the business ready to sell': 15,
      'Prepare my family / team to take over': 15,
      'Increase profit in the next 6–12 months': 5,
      'Reduce chaos and get my time back': 5
    };
    score += goalScores[answers.mostImportant] || 0;
  }

  return Math.min(score, 100);
}

export function getMissionScores(answers: Record<string, string>): MissionScores {
  return {
    cash_boost: scoreCashBoost(answers),
    ai_reception: scoreAiReception(answers),
    reviews_reputation: scoreReviewsReputation(answers),
    data_room: scoreDataRoom(answers)
  };
}

function buildWhyMessage(missionId: string, answers: Record<string, string>): string {
  switch (missionId) {
    case 'cash_boost':
      if (answers.pastCustomerOutreach === 'Not really' &&
          ['2,000 – 5,000', '5,000+'].includes(answers.pastCustomerCount)) {
        return `Because you have a large base of past customers and aren't doing much to reach them, a Cash-Boost mission can turn quiet customers into booked work quickly.`;
      } else if (answers.estimateFollowUp === 'No real process') {
        return `You already pay to generate customers, but many quotes are never followed up on. This mission is designed to pull those dollars out of your estimate pile.`;
      } else if (['500 – 2,000', '2,000 – 5,000', '5,000+'].includes(answers.pastCustomerCount)) {
        return `With ${answers.pastCustomerCount} past customers on file, database reactivation can generate quick revenue wins with minimal marketing spend.`;
      }
      return 'Database reactivation turns past customers into repeat business with minimal acquisition cost.';

    case 'ai_reception':
      if (['25–40%', '40–60%', '60%+'].includes(answers.missedCallsPercent)) {
        return `You reported missing a significant percentage of calls (${answers.missedCallsPercent}). A after-hours call coverage helps you stop losing jobs to voicemail.`;
      } else if (answers.phoneAnswering === 'Owner / family member') {
        return `Because the owner is answering phones, you're either missing calls during busy times or the owner can't focus on higher-value work. An after-hours call coverage solves both problems.`;
      }
      return 'An after-hours call coverage ensures you never miss an opportunity, even when your team is busy with current jobs.';

    case 'reviews_reputation':
      if (['Within 1 year', '1–3 years'].includes(answers.exitTimeline)) {
        return `With your exit timeline approaching, building social proof now increases buyer confidence and business value.`;
      } else if (answers.mostImportant === 'Get the business ready to sell') {
        return `Buyers look for consistent positive reviews as a sign of a healthy, well-managed business. Building this now adds to your valuation.`;
      }
      return 'Consistent 5-star reviews attract more customers and increase the perceived value of your business.';

    case 'data_room':
      if ((answers.documentOrganization === "It's a mess" || answers.scoreboardAccess === 'No') &&
          ['Within 1 year', '1–3 years'].includes(answers.exitTimeline)) {
        return `Your documents and key numbers are hard to find, and you're looking to exit soon. Buyers and banks see this as risk, which drags down valuation.`;
      } else if (answers.documentOrganization === "It's a mess") {
        return `Disorganized documents create risk and slow down decision-making. A clean data room makes your business easier to run and more valuable to buyers.`;
      } else if (answers.businessValueClarity === 'No idea') {
        return `You don't know what your business is worth today. A data room exercise helps you see the value and prepare for a future sale or financing.`;
      }
      return 'A buyer-ready data room increases your business value and speeds up due diligence when the time comes.';

    default:
      return 'This mission addresses a key gap in your business operations.';
  }
}

function getAverageTicket(answers: Record<string, string>): number {
  return AVERAGE_TICKET_BY_INDUSTRY[answers.industry] || 1000;
}

function getRevenueRangeMidpoint(answers: Record<string, string>): number {
  return REVENUE_RANGE_MIDPOINTS[answers.revenueRange] || 1000000;
}

function roundToNearestHundred(value: number): number {
  return Math.max(0, Math.round(value / 100) * 100);
}

export function calculateHiddenProfitEstimate(answers: Record<string, string>): HiddenProfitEstimate {
  const averageTicket = getAverageTicket(answers);
  const annualLeads = (parseInt(answers.avgLeadsPerMonth, 10) || 0) * 12;
  const pastCustomers = PAST_CUSTOMER_MIDPOINTS[answers.pastCustomerCount] || 0;
  const revenueMidpoint = getRevenueRangeMidpoint(answers);

  const missedCallRates = MISSED_CALL_RATE_RANGES[answers.missedCallsPercent] || [0.08, 0.12];
  const followUpRates = FOLLOW_UP_RECOVERY_RATES[answers.estimateFollowUp] || [0.02, 0.05];
  const reactivationRates = REACTIVATION_RATES[answers.pastCustomerOutreach] || [0.005, 0.01];

  const missedCallsLow = annualLeads * missedCallRates[0] * averageTicket * 0.35;
  const missedCallsHigh = annualLeads * missedCallRates[1] * averageTicket * 0.5;

  const followUpLow = annualLeads * followUpRates[0] * averageTicket;
  const followUpHigh = annualLeads * followUpRates[1] * averageTicket;

  const reactivationLow = pastCustomers * reactivationRates[0] * averageTicket;
  const reactivationHigh = pastCustomers * reactivationRates[1] * averageTicket;

  const opsLeverageLow = revenueMidpoint * 0.01;
  const opsLeverageHigh = revenueMidpoint * 0.025;

  const breakdown: ProfitBreakdownItem[] = [
    {
      id: 'cash_boost',
      title: 'Follow-up + reactivation leak',
      amountLow: roundToNearestHundred(followUpLow + reactivationLow),
      amountHigh: roundToNearestHundred(followUpHigh + reactivationHigh),
      detail: 'Unfollowed estimates and underused past customers are the fastest cash-recovery levers.',
    },
    {
      id: 'ai_reception',
      title: 'Missed-call leak',
      amountLow: roundToNearestHundred(missedCallsLow),
      amountHigh: roundToNearestHundred(missedCallsHigh),
      detail: 'Unanswered phones during business hours translate into lost booked jobs.',
    },
    {
      id: 'data_room',
      title: 'Ops visibility leak',
      amountLow: roundToNearestHundred(opsLeverageLow),
      amountHigh: roundToNearestHundred(opsLeverageHigh),
      detail: 'Weak scoreboards and scattered documentation slow execution and suppress valuation readiness.',
    },
  ].sort((a, b) => b.amountHigh - a.amountHigh);

  const annualLow = breakdown.reduce((sum, item) => sum + item.amountLow, 0);
  const annualHigh = breakdown.reduce((sum, item) => sum + item.amountHigh, 0);
  const answeredFields = [
    answers.avgLeadsPerMonth,
    answers.missedCallsPercent,
    answers.estimateFollowUp,
    answers.pastCustomerOutreach,
    answers.pastCustomerCount,
    answers.revenueRange,
    answers.scoreboardAccess,
  ].filter(Boolean).length;

  const confidenceLabel = answeredFields >= 6
    ? 'Directional estimate based on the answers you provided'
    : 'Early estimate — more precise after a live review';

  return {
    annualLow,
    annualHigh,
    confidenceLabel,
    breakdown,
  };
}

export function getPrimaryLeak(answers: Record<string, string>): PrimaryLeak {
  const estimate = calculateHiddenProfitEstimate(answers);
  const topLeak = estimate.breakdown[0];

  return {
    id: topLeak.id,
    title: topLeak.title,
    annualLow: topLeak.amountLow,
    annualHigh: topLeak.amountHigh,
    detail: topLeak.detail,
  };
}

export function getTopMissions(answers: Record<string, string>): RecommendedMission[] {
  const missionScores = getMissionScores(answers);
  const primaryLeak = getPrimaryLeak(answers);
  const primaryMissionMap: Record<string, string> = {
    cash_boost: 'cash_boost',
    ai_reception: 'ai_reception',
    data_room: 'data_room',
  };

  let entries: [string, number][] = Object.entries(missionScores);

  entries.sort((a, b) => b[1] - a[1]);

  const cashBoostScore = missionScores.cash_boost;
  const cashBoostQualifies = cashBoostScore >= 60 &&
    ['500 – 2,000', '2,000 – 5,000', '5,000+'].includes(answers.pastCustomerCount);

  const aiReceptionScore = missionScores.ai_reception;
  const aiReceptionQualifies = aiReceptionScore >= 60 &&
    ['25–40%', '40–60%', '60%+'].includes(answers.missedCallsPercent);

  const prioritizeMission = (missionId: string, targetIndex = 0): void => {
    const missionEntry = entries.find((entry) => entry[0] === missionId);
    if (!missionEntry) return;

    entries = entries.filter((entry) => entry[0] !== missionId);
    entries.splice(targetIndex, 0, missionEntry);
  };

  if (primaryMissionMap[primaryLeak.id]) {
    prioritizeMission(primaryMissionMap[primaryLeak.id], 0);
  }

  if (cashBoostQualifies) {
    prioritizeMission('cash_boost', 0);
  }

  if (aiReceptionQualifies) {
    const aiTargetIndex = entries[0]?.[0] === 'cash_boost' ? 1 : 0;
    prioritizeMission('ai_reception', aiTargetIndex);
  }

  const top3 = entries.slice(0, 3);

  return top3.map(([id, score]) => {
    const meta = MISSION_METADATA[id];
    const why = buildWhyMessage(id, answers);
    return {
      id,
      label: meta.label,
      description: meta.description,
      score,
      why,
      route: meta.route
    };
  });
}

export function getScoreStatus(score: number): ScoreStatus {
  if (score >= 70) {
    return { label: 'Strong foundation', color: 'green' };
  } else if (score >= 40) {
    return { label: 'In progress', color: 'yellow' };
  } else {
    return { label: 'Getting started', color: 'red' };
  }
}

export function getExitScoreStatus(score: number): ScoreStatus {
  if (score >= 70) {
    return { label: 'Buyer-friendly', color: 'green' };
  } else if (score >= 40) {
    return { label: 'Needs work', color: 'yellow' };
  } else {
    return { label: 'Not buyer-ready', color: 'red' };
  }
}

/**
 * Dollar-framed estimates -- translates scores and answers into
 * revenue-at-risk numbers that an HVAC owner actually cares about.
 * All figures are conservative annual estimates based on industry benchmarks.
 */

/* Revenue multipliers by revenue range (midpoint thousands) */
function getRevenueMidpoint(revenueRange: string): number {
  const map: Record<string, number> = {
    '< $500k': 350,
    '$500k – $1M': 750,
    '$1M – $3M': 2000,
    '$3M – $5M': 4000,
    '$5M+': 7000
  };
  return map[revenueRange] || 1500;
}

export function calculateDollarEstimates(answers: Record<string, string>): DollarEstimates {
  const revenue = getRevenueMidpoint(answers.revenueRange);

  /* ── Missed-call revenue leak ── */
  const missedCallPctMap: Record<string, number> = {
    '< 10%': 0.02,
    '10–25%': 0.12,
    '25–40%': 0.28,
    '40–60%': 0.45,
    '60%+': 0.60
  };
  const missedCallPct = missedCallPctMap[answers.missedCallsPercent] || 0.12;
  // ~10% of revenue flows through phone; missed-call loss = that slice * miss rate * close rate (0.6)
  const missedCallLoss = Math.round(revenue * 0.10 * missedCallPct * 0.6);

  /* ── No follow-up on estimates leak ── */
  const followUpLossMap: Record<string, number> = {
    'Yes, every quote gets multiple follow-ups': 0,
    'Sometimes, but not consistent': Math.round(revenue * 0.04),
    'No real process': Math.round(revenue * 0.10)
  };
  const followUpLoss = followUpLossMap[answers.estimateFollowUp] || 0;

  /* ── Database reactivation opportunity ── */
  const custCountRevMap: Record<string, { min: number; max: number }> = {
    '< 500': { min: 5000, max: 15000 },
    '500 – 2,000': { min: 15000, max: 45000 },
    '2,000 – 5,000': { min: 45000, max: 120000 },
    '5,000+': { min: 120000, max: 250000 }
  };
  let reactivationOpp = custCountRevMap[answers.pastCustomerCount] || { min: 10000, max: 30000 };
  // Scale down if already doing outreach
  if (answers.pastCustomerOutreach === 'Yes, multiple times a year') {
    reactivationOpp = { min: Math.round(reactivationOpp.min * 0.2), max: Math.round(reactivationOpp.max * 0.2) };
  } else if (answers.pastCustomerOutreach === 'Yes, once a year or less') {
    reactivationOpp = { min: Math.round(reactivationOpp.min * 0.5), max: Math.round(reactivationOpp.max * 0.5) };
  }

  /* ── Exit-value haircut from poor documentation / no scoreboard ── */
  let exitValueHaircut = 0;
  if (answers.documentOrganization === "It's a mess") exitValueHaircut += Math.round(revenue * 0.15);
  else if (answers.documentOrganization === "We can find most things, but it's scattered") exitValueHaircut += Math.round(revenue * 0.06);
  if (answers.scoreboardAccess === 'No') exitValueHaircut += Math.round(revenue * 0.08);
  else if (answers.scoreboardAccess === 'Kind of') exitValueHaircut += Math.round(revenue * 0.03);

  /* ── Total hidden profit ── */
  const totalLow = missedCallLoss + followUpLoss + reactivationOpp.min;
  const totalHigh = missedCallLoss + followUpLoss + reactivationOpp.max;

  return {
    missedCallLoss,
    followUpLoss,
    reactivationOpp,
    exitValueHaircut,
    totalHiddenProfit: { min: totalLow, max: totalHigh }
  };
}