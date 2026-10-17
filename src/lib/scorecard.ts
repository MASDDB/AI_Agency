export type BusinessType =
  | 'HVAC'
  | 'Plumbing'
  | 'Roofing'
  | 'Electrical'
  | 'Landscaping'
  | 'Concrete / Asphalt / Driveway'
  | 'Professional Services'
  | 'Other Local Service Business';

export type AnnualRevenue =
  | 'Under $500k'
  | '$500k–$1M'
  | '$1M–$3M'
  | '$3M–$5M'
  | '$5M–$10M'
  | '$10M+';

export type LeadResponseTime =
  | 'Under 5 minutes'
  | 'Within 1 hour'
  | 'Same day'
  | 'Next day'
  | 'It depends / not sure';

export type AfterHoursHandling =
  | 'They reach a live person'
  | 'They leave a voicemail'
  | 'They fill out a form'
  | 'We usually miss them'
  | 'Not sure';

export type ReactivationCadence =
  | 'Yes, consistently'
  | 'Sometimes'
  | 'Rarely'
  | 'No'
  | 'Not sure';

export type OwnerDependence =
  | 'It can run without me for weeks'
  | 'It can run without me for a few days'
  | 'I am needed most days'
  | 'I am needed every day'
  | 'The business depends heavily on me';

export type DocumentationLevel =
  | 'Yes, very well'
  | 'Somewhat'
  | 'A few things are documented'
  | 'Mostly in people’s heads'
  | 'No';

export type FinancialCleanliness =
  | 'Very clean and reviewed monthly'
  | 'Mostly clean'
  | 'Good enough but not buyer-ready'
  | 'Messy'
  | 'Not sure';

export type EbitdaAwareness =
  | 'Yes'
  | 'Somewhat'
  | 'I’ve heard of it but haven’t calculated it'
  | 'No'
  | 'Not sure';

export type DataRoomStatus = 'Yes' | 'Partially' | 'No' | 'What is a data room?';

export type ExitTimeline =
  | 'Within 12 months'
  | '1–3 years'
  | '3–5 years'
  | 'More than 5 years'
  | 'I just want more freedom and profit first';

export type PrimaryGoal =
  | 'Get more booked jobs'
  | 'Stop missing customers'
  | 'Recover past customers'
  | 'Make the business less dependent on me'
  | 'Prepare to sell'
  | 'Increase profitability'
  | 'Build a management team';

export interface ScorecardAnswers {
  businessType: BusinessType;
  annualRevenue: AnnualRevenue;
  leadResponseTime: LeadResponseTime;
  afterHoursHandling: AfterHoursHandling;
  reactivationCadence: ReactivationCadence;
  ownerDependence: OwnerDependence;
  documentationLevel: DocumentationLevel;
  financialCleanliness: FinancialCleanliness;
  ebitdaAwareness: EbitdaAwareness;
  dataRoomStatus: DataRoomStatus;
  exitTimeline: ExitTimeline;
  primaryGoal: PrimaryGoal;
}

export interface ScorecardLead extends ScorecardAnswers {
  firstName: string;
  lastName: string;
  businessName: string;
  email: string;
  phone: string;
  consent: boolean;
  smsConsent: boolean;
}

export type ScoreCategory =
  | 'Hidden Profit Score'
  | 'Speed-to-customer Score'
  | 'Owner Dependency Score'
  | 'Systems & Documentation Score'
  | 'Exit Readiness Score';

export type ScoreLabel =
  | 'At Risk'
  | 'Leaking Value'
  | 'Building'
  | 'Buyer-Ready Potential'
  | 'Exit-Ready Operator';

export interface ScorecardResults {
  hiddenProfitScore: number;
  speedToLeadScore: number;
  ownerDependencyScore: number;
  systemsDocumentationScore: number;
  exitReadinessScore: number;
  overallScore: number;
  scoreLabel: ScoreLabel;
  lowestScoreCategory: ScoreCategory;
  recommendedOffer:
    | 'Revenue Leak Fix Sprint'
    | 'After-Hours Call Coverage Sprint'
    | 'Owner Freedom / Systems Sprint'
    | 'Hardening Sprint'
    | 'Buyer-Ready Data Room Sprint'
    | '90-Day LAOS Partnership Plan';
  topPriorityGaps: ScoreCategory[];
}

export interface ScorecardQuestion {
  key: keyof ScorecardAnswers;
  title: string;
  options: string[];
  description?: string;
}

export const SCORECARD_QUESTIONS: ScorecardQuestion[] = [
  {
    key: 'businessType',
    title: 'What type of business do you own?',
    options: [
      'HVAC',
      'Plumbing',
      'Roofing',
      'Electrical',
      'Landscaping',
      'Concrete / Asphalt / Driveway',
      'Professional Services',
      'Other Local Service Business',
    ],
  },
  {
    key: 'annualRevenue',
    title: 'What is your approximate annual revenue?',
    options: ['Under $500k', '$500k–$1M', '$1M–$3M', '$3M–$5M', '$5M–$10M', '$10M+'],
  },
  {
    key: 'leadResponseTime',
    title: 'How quickly do you usually respond to new customers?',
    options: ['Under 5 minutes', 'Within 1 hour', 'Same day', 'Next day', 'It depends / not sure'],
  },
  {
    key: 'afterHoursHandling',
    title: 'What happens when someone calls after hours?',
    options: ['They reach a live person', 'They leave a voicemail', 'They fill out a form', 'We usually miss them', 'Not sure'],
  },
  {
    key: 'reactivationCadence',
    title: 'Do you currently reactivate old customers, past customers, and unsold estimates?',
    options: ['Yes, consistently', 'Sometimes', 'Rarely', 'No', 'Not sure'],
  },
  {
    key: 'ownerDependence',
    title: 'How dependent is the business on you personally?',
    options: [
      'It can run without me for weeks',
      'It can run without me for a few days',
      'I am needed most days',
      'I am needed every day',
      'The business depends heavily on me',
    ],
  },
  {
    key: 'documentationLevel',
    title: 'Are your SOPs, processes, and team responsibilities documented?',
    options: ['Yes, very well', 'Somewhat', 'A few things are documented', 'Mostly in people’s heads', 'No'],
  },
  {
    key: 'financialCleanliness',
    title: 'How clean and organized are your financials?',
    options: ['Very clean and reviewed monthly', 'Mostly clean', 'Good enough but not buyer-ready', 'Messy', 'Not sure'],
  },
  {
    key: 'ebitdaAwareness',
    title: 'Do you know your add-backs, adjusted EBITDA, or true owner benefit?',
    options: ['Yes', 'Somewhat', 'I’ve heard of it but haven’t calculated it', 'No', 'Not sure'],
  },
  {
    key: 'dataRoomStatus',
    title: 'Do you have a buyer-ready data room prepared?',
    options: ['Yes', 'Partially', 'No', 'What is a data room?'],
  },
  {
    key: 'exitTimeline',
    title: 'When would you ideally like to exit, sell, step back, or reduce daily involvement?',
    options: ['Within 12 months', '1–3 years', '3–5 years', 'More than 5 years', 'I just want more freedom and profit first'],
  },
  {
    key: 'primaryGoal',
    title: 'What is your biggest goal right now?',
    options: [
      'Get more booked jobs',
      'Stop missing customers',
      'Recover past customers',
      'Make the business less dependent on me',
      'Prepare to sell',
      'Increase profitability',
      'Build a management team',
    ],
  },
];

const scoreMaps = {
  annualRevenue: {
    'Under $500k': 58,
    '$500k–$1M': 66,
    '$1M–$3M': 74,
    '$3M–$5M': 76,
    '$5M–$10M': 74,
    '$10M+': 70,
  },
  leadResponseTime: {
    'Under 5 minutes': 98,
    'Within 1 hour': 82,
    'Same day': 58,
    'Next day': 28,
    'It depends / not sure': 38,
  },
  afterHoursHandling: {
    'They reach a live person': 95,
    'They leave a voicemail': 48,
    'They fill out a form': 55,
    'We usually miss them': 18,
    'Not sure': 30,
  },
  reactivationCadence: {
    'Yes, consistently': 95,
    'Sometimes': 68,
    'Rarely': 42,
    'No': 18,
    'Not sure': 28,
  },
  ownerDependence: {
    'It can run without me for weeks': 96,
    'It can run without me for a few days': 78,
    'I am needed most days': 52,
    'I am needed every day': 28,
    'The business depends heavily on me': 12,
  },
  documentationLevel: {
    'Yes, very well': 96,
    'Somewhat': 74,
    'A few things are documented': 52,
    'Mostly in people’s heads': 24,
    'No': 12,
  },
  financialCleanliness: {
    'Very clean and reviewed monthly': 95,
    'Mostly clean': 76,
    'Good enough but not buyer-ready': 54,
    'Messy': 22,
    'Not sure': 30,
  },
  ebitdaAwareness: {
    Yes: 92,
    Somewhat: 68,
    'I’ve heard of it but haven’t calculated it': 40,
    No: 18,
    'Not sure': 26,
  },
  dataRoomStatus: {
    Yes: 95,
    Partially: 60,
    No: 22,
    'What is a data room?': 10,
  },
  exitTimeline: {
    'Within 12 months': 80,
    '1–3 years': 74,
    '3–5 years': 66,
    'More than 5 years': 58,
    'I just want more freedom and profit first': 54,
  },
};

const clamp = (value: number) => Math.max(0, Math.min(100, Math.round(value)));

const average = (...values: number[]) => clamp(values.reduce((sum, value) => sum + value, 0) / values.length);

export const getScoreLabel = (score: number): ScoreLabel => {
  if (score <= 39) return 'At Risk';
  if (score <= 59) return 'Leaking Value';
  if (score <= 74) return 'Building';
  if (score <= 89) return 'Buyer-Ready Potential';
  return 'Exit-Ready Operator';
};

export const getScoreInterpretation = (score: number): string => {
  if (score <= 39) {
    return 'Your business may be leaving serious value exposed. The good news: the right systems can often create fast clarity and momentum.';
  }
  if (score <= 59) {
    return 'You likely have a real business with real opportunity, but buyers may see avoidable risk in your customer flow, systems, owner dependence, or documentation.';
  }
  if (score <= 74) {
    return 'You’re building something valuable, but a few operational gaps may be limiting profit, freedom, and buyer confidence.';
  }
  if (score <= 89) {
    return 'You may be closer to buyer-ready than most owners, but tightening the right areas could make the business cleaner, stronger, and easier to transfer.';
  }
  return 'You appear to have strong fundamentals. The next move is to package the business clearly so buyers, lenders, or successors can understand the value.';
};

export const getIssueCopy = (category: ScoreCategory) => {
  const base = {
    'Hidden Profit Score': {
      issue: 'Missed calls, slow follow-up, and underused past customers can quietly reduce cash flow.',
      why: 'Buyers and operators value reliable revenue systems more than owner-driven hustle.',
      urgent: 'It becomes urgent when marketing spend grows but conversions and repeat revenue stay inconsistent.',
    },
    'Speed-to-customer Score': {
      issue: 'customer response delays and after-hours call gaps can drain booked work before your team ever gets a chance.',
      why: 'Speed often shapes conversion quality, appointment volume, and customer trust.',
      urgent: 'It becomes urgent when call volume is healthy but booked jobs still feel unpredictable.',
    },
    'Owner Dependency Score': {
      issue: 'Too much key knowledge, decision-making, or client trust may still sit with the owner personally.',
      why: 'Owner dependence often lowers freedom now and transferability later.',
      urgent: 'It becomes urgent when time off feels impossible or growth stalls without your daily involvement.',
    },
    'Systems & Documentation Score': {
      issue: 'Weak SOPs, unclear handoffs, and inconsistent records can create hidden friction across the business.',
      why: 'Operational clarity helps teams perform better and helps buyers see a cleaner business.',
      urgent: 'It becomes urgent when hiring, training, or delegation creates repeated bottlenecks.',
    },
    'Exit Readiness Score': {
      issue: 'Buyer-readiness often slips when financials, add-backs, and due-diligence materials are incomplete or unclear.',
      why: 'Cleaner documentation can improve confidence, reduce friction, and support a smoother transition.',
      urgent: 'It becomes urgent long before a sale process starts, especially if you want optionality within the next few years.',
    },
  } as const;

  return base[category];
};

export const calculateScorecardResults = (answers: ScorecardAnswers): ScorecardResults => {
  const hiddenProfitScore = average(
    scoreMaps.leadResponseTime[answers.leadResponseTime],
    scoreMaps.afterHoursHandling[answers.afterHoursHandling],
    scoreMaps.reactivationCadence[answers.reactivationCadence],
    scoreMaps.annualRevenue[answers.annualRevenue],
  );

  const speedToLeadScore = average(
    scoreMaps.leadResponseTime[answers.leadResponseTime],
    scoreMaps.afterHoursHandling[answers.afterHoursHandling],
    scoreMaps.reactivationCadence[answers.reactivationCadence],
  );

  const ownerDependencyScore = average(
    scoreMaps.ownerDependence[answers.ownerDependence],
    scoreMaps.documentationLevel[answers.documentationLevel],
    scoreMaps.financialCleanliness[answers.financialCleanliness],
  );

  const systemsDocumentationScore = average(
    scoreMaps.documentationLevel[answers.documentationLevel],
    scoreMaps.financialCleanliness[answers.financialCleanliness],
    scoreMaps.reactivationCadence[answers.reactivationCadence],
  );

  const exitReadinessScore = average(
    scoreMaps.financialCleanliness[answers.financialCleanliness],
    scoreMaps.ebitdaAwareness[answers.ebitdaAwareness],
    scoreMaps.dataRoomStatus[answers.dataRoomStatus],
    scoreMaps.exitTimeline[answers.exitTimeline],
  );

  const categoryScores: Array<{ category: ScoreCategory; score: number }> = [
    { category: 'Hidden Profit Score', score: hiddenProfitScore },
    { category: 'Speed-to-customer Score', score: speedToLeadScore },
    { category: 'Owner Dependency Score', score: ownerDependencyScore },
    { category: 'Systems & Documentation Score', score: systemsDocumentationScore },
    { category: 'Exit Readiness Score', score: exitReadinessScore },
  ];

  categoryScores.sort((a, b) => a.score - b.score);

  const overallScore = average(
    hiddenProfitScore,
    speedToLeadScore,
    ownerDependencyScore,
    systemsDocumentationScore,
    exitReadinessScore,
  );

  const lowestScoreCategory = categoryScores[0].category;
  const scoreLabel = getScoreLabel(overallScore);
  const lowScoreCount = categoryScores.filter((entry) => entry.score < 50).length;

  let recommendedOffer: ScorecardResults['recommendedOffer'];

  if (lowScoreCount >= 2) {
    recommendedOffer = '90-Day LAOS Partnership Plan';
  } else {
    const offerMap = {
      'Hidden Profit Score': 'Revenue Leak Fix Sprint',
      'Speed-to-customer Score': 'After-Hours Call Coverage Sprint',
      'Owner Dependency Score': 'Owner Freedom / Systems Sprint',
      'Systems & Documentation Score': 'Hardening Sprint',
      'Exit Readiness Score': 'Buyer-Ready Data Room Sprint',
    } as const satisfies Record<
      ScoreCategory,
      Exclude<ScorecardResults['recommendedOffer'], '90-Day LAOS Partnership Plan'>
    >;

    recommendedOffer = offerMap[lowestScoreCategory];
  }

  return {
    hiddenProfitScore,
    speedToLeadScore,
    ownerDependencyScore,
    systemsDocumentationScore,
    exitReadinessScore,
    overallScore,
    scoreLabel,
    lowestScoreCategory,
    recommendedOffer,
    topPriorityGaps: categoryScores.slice(0, 3).map((entry) => entry.category),
  };
};

export const scorecardResultsStorageKey = 'laos-scorecard-results';
export const scorecardDraftStorageKey = 'laos-scorecard-draft';

export const defaultBookingUrl = 'https://cal.com/derrick-barnett-kxiqoc/30min';
