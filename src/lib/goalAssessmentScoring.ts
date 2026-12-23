export type AssessmentGoal = 'recover_hidden_profits' | 'business_freedom';

export type GoalScoreType = 'Hidden Profit Recovery Score' | 'Business Freedom Score';

export interface GoalScoreResult {
  score: number;
  scoreType: GoalScoreType;
  label: string;
  recommendedMission: string;
  answeredWeight: number;
}

type Answer = Record<string, string>;
type WeightedQuestion = { field: string; weight: number; values: Record<string, number> };

const recoveryQuestions: WeightedQuestion[] = [
  { field: 'missedCallsPercent', weight: 15, values: { '< 10%': 0, '10–25%': 4, '25–40%': 8, '40–60%': 12, '60%+': 15 } },
  { field: 'responseSpeed', weight: 15, values: { 'Within a few minutes': 0, 'Within one hour': 4, 'Same day': 8, 'One or two business days': 12, 'Not consistently tracked': 15 } },
  { field: 'estimateFollowUp', weight: 15, values: { 'Documented follow-up sequence': 0, 'Several personal follow-ups': 4, 'One follow-up': 8, 'Inconsistent': 12, 'No follow-up': 15 } },
  { field: 'pastCustomerOutreach', weight: 15, values: { 'Regular campaigns': 0, 'Occasional reminders': 4, 'Manual outreach': 8, 'Mostly wait for return': 12, 'No usable customer list': 15 } },
  // Option strings below MUST match src/lib/assessmentQuestions.ts exactly — a
  // mismatch silently scores 0 points while still carrying full weight, which
  // caps the reachable range (the S12 defect: worst-case answers scored 60/100).
  { field: 'websiteConversionPath', weight: 15, values: { 'Get answers, request service, and move toward booking': 0, 'Request service or submit a form': 4, 'Call or send a basic message': 8, 'Read information and find a phone number': 12, 'We are not sure': 15 } },
  { field: 'afterHoursHandling', weight: 10, values: { 'Clear after-hours response path': 0, 'A person is usually available': 3, 'Customers can leave a message': 6, 'They are told to call back during business hours': 8, 'We have not defined this': 10 } },
  { field: 'opportunityVisibility', weight: 15, values: { 'We track inquiries, response time, bookings, and follow-up': 0, 'We track some of those items': 4, 'We mainly track completed jobs': 8, 'We rely on memory or scattered systems': 12, 'We have very little visibility': 15 } },
  { field: 'annualRevenue', weight: 0, values: {} },
  { field: 'ownerInvolvement', weight: 0, values: {} },
];

const freedomQuestions: WeightedQuestion[] = [
  { field: 'ownerDependence', weight: 20, values: { 'The business would operate normally': 20, 'Managers would handle most issues': 15, 'Some areas would slow down': 10, 'Major decisions would wait for me': 5, 'The business would struggle significantly': 0 } },
  { field: 'documentationLevel', weight: 15, values: { 'Core processes are documented and used': 15, 'Important processes are documented': 11, 'Some processes are written down': 7, 'Most knowledge is informal': 3, 'Little or nothing is documented': 0 } },
  { field: 'managementDepth', weight: 15, values: { 'A capable management team': 15, 'One trusted manager': 11, 'Experienced employees': 7, 'Decisions usually come back to me': 3, 'Nobody else can reliably make them': 0 } },
  { field: 'financialVisibility', weight: 15, values: { 'Current, accurate, and reviewed regularly': 15, 'Accurate but not reviewed consistently': 11, 'Reports exist but are not fully trusted': 7, 'Information is delayed or incomplete': 3, 'We have limited financial visibility': 0 } },
  { field: 'recurringCustomerValue', weight: 10, values: { 'Highly predictable and tracked': 10, 'Fairly predictable': 7, 'Some repeat business but not measured': 5, 'Mostly one-time transactions': 2, 'We do not know': 0 } },
  { field: 'concentrationRisk', weight: 10, values: { 'Very diversified': 10, 'Some concentration, but manageable': 7, 'Noticeable concentration': 4, 'Highly dependent on a few relationships': 1, 'We have not measured this': 0 } },
  { field: 'recordsReadiness', weight: 15, values: { 'Organized, current, and easy to verify': 15, 'Mostly organized': 11, 'Records exist but require cleanup': 7, 'Records are scattered': 3, 'We have not prepared them': 0 } },
  { field: 'annualRevenue', weight: 0, values: {} },
  { field: 'ownerInvolvement', weight: 0, values: {} },
];

function weightedScore(answers: Answer, questions: WeightedQuestion[], goal: AssessmentGoal): GoalScoreResult {
  const scored = questions.filter((question) => question.weight > 0 && answers[question.field]);
  const answeredWeight = scored.reduce((sum, question) => sum + question.weight, 0);
  const points = scored.reduce((sum, question) => sum + (question.values[answers[question.field]] ?? 0), 0);
  const score = answeredWeight ? Math.round((points / answeredWeight) * 100) : 0;
  if (goal === 'recover_hidden_profits') {
    return {
      score: Math.max(0, Math.min(100, score)),
      scoreType: 'Hidden Profit Recovery Score',
      label: score >= 80 ? 'Significant hidden-profit exposure' : score >= 65 ? 'High-priority recovery opportunity' : score >= 45 ? 'Meaningful hidden-profit opportunity' : score >= 25 ? 'Recoverable gaps' : 'Strong recovery foundation',
      recommendedMission: score >= 65 ? 'Missed-call and response recovery' : score >= 45 ? 'Estimate follow-up and customer reactivation' : 'Opportunity visibility system',
      answeredWeight,
    };
  }
  return {
    score: Math.max(0, Math.min(100, score)),
    scoreType: 'Business Freedom Score',
    label: score >= 80 ? 'Buyer-ready foundation' : score >= 65 ? 'Stronger owner independence' : score >= 45 ? 'Developing transferability' : score >= 25 ? 'Early business freedom stage' : 'Owner-dependent foundation',
    recommendedMission: score < 45 ? 'Owner-dependence reduction and systems documentation' : score < 65 ? 'Management accountability and financial visibility' : 'Buyer-ready records and data room preparation',
    answeredWeight,
  };
}

export function calculateGoalScore(answers: Answer, goal: AssessmentGoal): GoalScoreResult {
  return weightedScore(answers, goal === 'recover_hidden_profits' ? recoveryQuestions : freedomQuestions, goal);
}
