// ── The live questionnaire — single source of truth ─────────────────────────
// Moved out of the page so the scoring and estimation models, and the tests
// that guard them, all read the SAME option strings. The S12 defect was a model
// keyed to a vocabulary the live quiz never emits; keeping the copy here means a
// changed option is a compile or test failure rather than a silent $0.

export type AssessmentGoal = 'recover_hidden_profits' | 'business_freedom';

export type Question = { field: string; title: string; options: string[] };

export const UNIVERSAL_QUESTIONS: Question[] = [
  { field: 'goal', title: 'What would create the biggest win for your business right now?', options: ['Recover more hidden profits now', 'Build a business that can help me retire rich and leave clean'] },
  { field: 'industry', title: 'What type of business do you run?', options: ['HVAC', 'Plumbing', 'Electrical', 'Roofing', 'Landscaping', 'Other'] },
  { field: 'annualRevenue', title: 'What is your approximate annual revenue?', options: ['Under $500k', '$500k–$1M', '$1M–$3M', '$3M–$5M', '$5M–$10M', '$10M+'] },
  { field: 'capacityNextMonth', title: 'If more work came in next month, could you handle it?', options: ['Yes, comfortably', 'Yes, with some juggling', 'Barely - we are near capacity', 'No - we are at capacity', 'Not sure'] },
  { field: 'ownerInvolvement', title: 'How involved are you in day-to-day operations?', options: ['I handle most daily decisions', 'I manage several key areas', 'I mainly oversee managers', 'I am mostly strategic', 'It varies by season'] },
];

export const RECOVERY_QUESTIONS: Question[] = [
  { field: 'missedCallsPercent', title: 'What percentage of calls go unanswered or reach voicemail during business hours?', options: ['< 10%', '10–25%', '25–40%', '40–60%', '60%+'] },
  { field: 'responseSpeed', title: 'How quickly does your business usually respond to a new inquiry?', options: ['Within a few minutes', 'Within one hour', 'Same day', 'One or two business days', 'Not consistently tracked'] },
  { field: 'estimateFollowUp', title: 'What happens after an estimate is sent and the customer does not immediately accept?', options: ['Documented follow-up sequence', 'Several personal follow-ups', 'One follow-up', 'Inconsistent', 'No follow-up'] },
  // Added 2026-12-24 so ladder row 1 (Reactivation Test) is reachable: §5 rules 7
  // and 8 turn on how many past customers exist, and no question asked it.
  // Added 2026-12-24 so ladder row 7 (unsold-estimate recovery) is reachable:
  // §5 rule 10 needs an open-estimate count of 50+ and a $4,000+ ticket.
  { field: 'openEstimateCount', title: 'Roughly how many estimates or quotes are sitting open right now?', options: ['None right now', 'Under 10', '10–50', '50–150', 'Over 150'] },
  { field: 'averageTicket', title: 'What is a typical job worth to you?', options: ['Under $500', '$500–$1,500', '$1,500–$4,000', '$4,000–$10,000', 'Over $10,000'] },
  { field: 'pastCustomerCount', title: 'Roughly how many past customers do you have contact details for?', options: ['None I could use', 'Under 500', '500–1,500', '1,500–5,000', 'Over 5,000'] },
  { field: 'pastCustomerOutreach', title: 'How do you stay in touch with past customers who have not contacted you recently?', options: ['Regular campaigns', 'Occasional reminders', 'Manual outreach', 'Mostly wait for return', 'No usable customer list'] },
  { field: 'websiteConversionPath', title: 'What can a new visitor do on your website today?', options: ['Get answers, request service, and move toward booking', 'Request service or submit a form', 'Call or send a basic message', 'Read information and find a phone number', 'We are not sure'] },
  { field: 'afterHoursHandling', title: 'What happens when a customer needs help outside normal office hours?', options: ['Clear after-hours response path', 'A person is usually available', 'Customers can leave a message', 'They are told to call back during business hours', 'We have not defined this'] },
  { field: 'opportunityVisibility', title: 'How well can you see where new customer opportunities are being lost?', options: ['We track inquiries, response time, bookings, and follow-up', 'We track some of those items', 'We mainly track completed jobs', 'We rely on memory or scattered systems', 'We have very little visibility'] },
];

export const FREEDOM_QUESTIONS: Question[] = [
  { field: 'ownerDependence', title: 'If you were unavailable for 30 days, what would happen to the business?', options: ['The business would operate normally', 'Managers would handle most issues', 'Some areas would slow down', 'Major decisions would wait for me', 'The business would struggle significantly'] },
  { field: 'documentationLevel', title: 'How well are the key ways your business operates documented?', options: ['Core processes are documented and used', 'Important processes are documented', 'Some processes are written down', 'Most knowledge is informal', 'Little or nothing is documented'] },
  { field: 'managementDepth', title: 'Who can make important operating decisions when you are not available?', options: ['A capable management team', 'One trusted manager', 'Experienced employees', 'Decisions usually come back to me', 'Nobody else can reliably make them'] },
  { field: 'financialVisibility', title: 'How confident are you in the accuracy and usefulness of your financial information?', options: ['Current, accurate, and reviewed regularly', 'Accurate but not reviewed consistently', 'Reports exist but are not fully trusted', 'Information is delayed or incomplete', 'We have limited financial visibility'] },
  { field: 'recurringCustomerValue', title: 'How predictable is your repeat and recurring customer revenue?', options: ['Highly predictable and tracked', 'Fairly predictable', 'Some repeat business but not measured', 'Mostly one-time transactions', 'We do not know'] },
  { field: 'concentrationRisk', title: 'How dependent is the business on a small number of customers, referral sources, or employees?', options: ['Very diversified', 'Some concentration, but manageable', 'Noticeable concentration', 'Highly dependent on a few relationships', 'We have not measured this'] },
  { field: 'recordsReadiness', title: 'How prepared are your business records for a future buyer, lender, successor, or partner to review?', options: ['Organized, current, and easy to verify', 'Mostly organized', 'Records exist but require cleanup', 'Records are scattered', 'We have not prepared them'] },
];

export function questionsFor(goal: AssessmentGoal | null): Question[] {
  if (!goal) return UNIVERSAL_QUESTIONS;
  return [...UNIVERSAL_QUESTIONS, ...(goal === 'recover_hidden_profits' ? RECOVERY_QUESTIONS : FREEDOM_QUESTIONS)];
}

export function branchQuestions(goal: AssessmentGoal | null): Question[] {
  if (!goal) return [];
  return goal === 'recover_hidden_profits' ? RECOVERY_QUESTIONS : FREEDOM_QUESTIONS;
}

export function goalFromAnswer(answer: string | undefined): AssessmentGoal | null {
  if (!answer) return null;
  return answer.startsWith('Recover') ? 'recover_hidden_profits' : 'business_freedom';
}

// The mission a prospect is given is the one their recommended package fixes —
// derived from the package, never from the (now removed) leak table, so the
// report cannot name a system the recommendation did not choose.
export const PACKAGE_MISSIONS: Record<string, string> = {
  magnet: 'Local visibility and reputation',
  insurance: 'Missed calls, follow-up and booking',
  engine: 'Past-customer reactivation',
  dominator: 'Conversion first, then reactivation',
  // Ratified ladder rows that are not monthly packages (C27). The mission names
  // the same work the offer sells, so the report cannot contradict the price.
  sprint: 'Missed-call and response recovery',
  reactivation_test: 'Past-customer reactivation',
  unsold_estimates: 'Unsold estimate follow-up',
  legacy_readiness: 'Business freedom baseline',
  legacy_accelerator: 'Owner independence and clean records',
  legacy_growth: 'Transferable value, maintained',
};

export function missionForPackage(packageId: string | null | undefined, fallback: string): string {
  return (packageId && PACKAGE_MISSIONS[packageId]) || fallback;
}

// S18, decided 2026-12-24: the mission names what the ROUTED offer does, because
// the offer is now chosen by the ratified routing table (C27) while the dollar
// range is chosen by the estimator. Both are right about different things; only
// the offer can name the next move. The range stays on the page as the reason to
// look. Fallback is used only when nothing was routed.
export function missionForRoute(offerId: string | null | undefined, fallback: string): string {
  const fromOffer = offerId ? PACKAGE_MISSIONS[offerId] : undefined;
  return fromOffer ?? fallback;
}

// Capacity gates the combined package. Asking it beats assuming it: the engine
// could previously only recommend the top package when the caller hardcoded
// capacityConfirmed: true, which meant no live respondent could ever reach it.
const CAPACITY_YES = new Set(['Yes, comfortably', 'Yes, with some juggling']);
const CAPACITY_NO = new Set(['Barely - we are near capacity', 'No - we are at capacity']);

export function capacityConfirmedFromAnswer(answer: string | undefined): boolean | undefined {
  // Exact matches only: a prefix test reads "Not sure" as a "No".
  if (!answer) return undefined;
  if (CAPACITY_YES.has(answer)) return true;
  if (CAPACITY_NO.has(answer)) return false;
  return undefined; // "Not sure" is not a confirmation
}
