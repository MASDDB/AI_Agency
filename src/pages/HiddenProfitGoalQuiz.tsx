import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { calculateGoalScore, type AssessmentGoal } from '../lib/goalAssessmentScoring';
import { derivePd2Scores } from '../lib/pd2Derived';
import { recommendPackage } from '../lib/profitDetectiveRecommender';
import { calculateHiddenProfitEstimate, getPrimaryLeak, getTopMissions } from '../lib/scoreUtils';
import { calculateDollarEstimates } from '../lib/scoreUtils';
import { calculateQualification } from '../lib/qualificationUtils';
import { ASSESSMENT_EXPERIMENT_ID } from '../lib/assessmentExperiment';
import { getUtmForAnalytics } from '../lib/utmUtils';
import { trackFunnelLeadCaptured, trackFunnelStart, trackQuizCompleted, trackQuizStepCompleted } from '../lib/funnelAnalytics';

const STORAGE_KEY = 'lillian-hidden-profit-goal-quiz';
const CONSENT_TEXT = 'I agree to receive my Hidden Profit Check-Up results by email from Lillian Management LLC. Optional marketing text/call consent is separately selected. Consent is not a condition of purchase. Message frequency varies; message and data rates may apply. Reply STOP to opt out or HELP for help.';
const US_PHONE_PATTERN = /^[2-9][0-9]{2}[2-9][0-9]{6}$/;

function isValidUsPhone(value: string): boolean {
  return US_PHONE_PATTERN.test(value.replace(/\D/g, ''));
}

type Lead = { firstName: string; lastName: string; companyName: string; email: string; phone: string; website: string };
type Consent = { resultsEmail: boolean; sms: boolean; call: boolean };
type Question = { field: string; title: string; options: string[] };
type Answers = Record<string, string>;

const universal: Question[] = [
  { field: 'goal', title: 'What would create the biggest win for your business right now?', options: ['Recover more hidden profits now', 'Build a business that can help me retire rich and leave clean'] },
  { field: 'industry', title: 'What type of business do you run?', options: ['HVAC', 'Plumbing', 'Electrical', 'Roofing', 'Landscaping', 'Other'] },
  { field: 'annualRevenue', title: 'What is your approximate annual revenue?', options: ['Under $500k', '$500k–$1M', '$1M–$3M', '$3M–$5M', '$5M–$10M', '$10M+'] },
  { field: 'ownerInvolvement', title: 'How involved are you in day-to-day operations?', options: ['I handle most daily decisions', 'I manage several key areas', 'I mainly oversee managers', 'I am mostly strategic', 'It varies by season'] },
];

const recovery: Question[] = [
  { field: 'missedCallsPercent', title: 'What percentage of calls go unanswered or reach voicemail during business hours?', options: ['< 10%', '10–25%', '25–40%', '40–60%', '60%+'] },
  { field: 'responseSpeed', title: 'How quickly does your business usually respond to a new inquiry?', options: ['Within a few minutes', 'Within one hour', 'Same day', 'One or two business days', 'Not consistently tracked'] },
  { field: 'estimateFollowUp', title: 'What happens after an estimate is sent and the customer does not immediately accept?', options: ['Documented follow-up sequence', 'Several personal follow-ups', 'One follow-up', 'Inconsistent', 'No follow-up'] },
  { field: 'pastCustomerOutreach', title: 'How do you stay in touch with past customers who have not contacted you recently?', options: ['Regular campaigns', 'Occasional reminders', 'Manual outreach', 'Mostly wait for return', 'No usable customer list'] },
  { field: 'websiteConversionPath', title: 'What can a new visitor do on your website today?', options: ['Get answers, request service, and move toward booking', 'Request service or submit a form', 'Call or send a basic message', 'Read information and find a phone number', 'We are not sure'] },
  { field: 'afterHoursHandling', title: 'What happens when a customer needs help outside normal office hours?', options: ['Clear after-hours response path', 'A person is usually available', 'Customers can leave a message', 'They are told to call back during business hours', 'We have not defined this'] },
  { field: 'opportunityVisibility', title: 'How well can you see where new customer opportunities are being lost?', options: ['We track inquiries, response time, bookings, and follow-up', 'We track some of those items', 'We mainly track completed jobs', 'We rely on memory or scattered systems', 'We have very little visibility'] },
];

const freedom: Question[] = [
  { field: 'ownerDependence', title: 'If you were unavailable for 30 days, what would happen to the business?', options: ['The business would operate normally', 'Managers would handle most issues', 'Some areas would slow down', 'Major decisions would wait for me', 'The business would struggle significantly'] },
  { field: 'documentationLevel', title: 'How well are the key ways your business operates documented?', options: ['Core processes are documented and used', 'Important processes are documented', 'Some processes are written down', 'Most knowledge is informal', 'Little or nothing is documented'] },
  { field: 'managementDepth', title: 'Who can make important operating decisions when you are not available?', options: ['A capable management team', 'One trusted manager', 'Experienced employees', 'Decisions usually come back to me', 'Nobody else can reliably make them'] },
  { field: 'financialVisibility', title: 'How confident are you in the accuracy and usefulness of your financial information?', options: ['Current, accurate, and reviewed regularly', 'Accurate but not reviewed consistently', 'Reports exist but are not fully trusted', 'Information is delayed or incomplete', 'We have limited financial visibility'] },
  { field: 'recurringCustomerValue', title: 'How predictable is your repeat and recurring customer revenue?', options: ['Highly predictable and tracked', 'Fairly predictable', 'Some repeat business but not measured', 'Mostly one-time transactions', 'We do not know'] },
  { field: 'concentrationRisk', title: 'How dependent is the business on a small number of customers, referral sources, or employees?', options: ['Very diversified', 'Some concentration, but manageable', 'Noticeable concentration', 'Highly dependent on a few relationships', 'We have not measured this'] },
  { field: 'recordsReadiness', title: 'How prepared are your business records for a future buyer, lender, successor, or partner to review?', options: ['Organized, current, and easy to verify', 'Mostly organized', 'Records exist but require cleanup', 'Records are scattered', 'We have not prepared them'] },
];

const emptyLead: Lead = { firstName: '', lastName: '', companyName: '', email: '', phone: '', website: '' };
const emptyConsent: Consent = { resultsEmail: false, sms: false, call: false };

export default function HiddenProfitGoalQuiz(): React.ReactElement {
  const navigate = useNavigate();
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [lead, setLead] = useState<Lead>(emptyLead);
  const [consent, setConsent] = useState<Consent>(emptyConsent);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const goal = answers.goal ? (answers.goal.startsWith('Recover') ? 'recover_hidden_profits' : 'business_freedom') as AssessmentGoal : null;
  const questions = useMemo(() => goal ? [...universal, ...(goal === 'recover_hidden_profits' ? recovery : freedom)] : universal, [goal]);
  const isContact = index >= questions.length;
  const current = questions[index];
  const total = questions.length + 1;

  useEffect(() => {
    trackFunnelStart('goal_routed_hidden_profit_quiz');
    try {
      const stored = window.sessionStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (parsed.answers) setAnswers(parsed.answers);
        if (parsed.lead) setLead({ ...emptyLead, ...parsed.lead });
        if (parsed.consent) setConsent({ ...emptyConsent, ...parsed.consent });
      }
    } catch { /* ignore malformed draft */ }
  }, []);

  useEffect(() => {
    try { window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify({ answers, lead, consent })); } catch { /* ignore */ }
  }, [answers, lead, consent]);

  const advance = () => {
    if (!isContact && (!current || !answers[current.field])) { setError('Please choose an answer to continue.'); return; }
    setError('');
    trackQuizStepCompleted(index, total);
    setIndex((value) => value + 1);
  };

  const submit = async () => {
    if (!lead.firstName || !lead.companyName || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email) || !isValidUsPhone(lead.phone) || !consent.resultsEmail) { setError('Please complete your name, company, valid email, and a valid 10-digit US phone number.'); return; }
    if (!goal) { setError('Please select your primary business goal.'); return; }
    setSubmitting(true); setError('');
    const result = calculateGoalScore(answers, goal);
    const estimate = calculateHiddenProfitEstimate(answers);
    const topLeak = getPrimaryLeak(answers);
    const mission = getTopMissions(answers)[0];
    const qualification = calculateQualification(answers, calculateDollarEstimates(answers));
    const attribution = getUtmForAnalytics();
    trackQuizCompleted({ ...answers, ...lead, goal, scoreType: result.scoreType });
    trackFunnelLeadCaptured({ name: lead.firstName, company: lead.companyName, email: lead.email, goal, ...attribution });
    try {
      const pd2 = goal === 'recover_hidden_profits' ? derivePd2Scores(answers) : null;
      const pd2Recommendation = pd2 ? recommendPackage(
        { version: 'pd2-derived', categories: Object.fromEntries(Object.entries(pd2.categories).map(([k, v]) => [k, { ...v, validCount: v.score === null ? 0 : (k === 'conversion' ? 4 : k === 'acquisition' ? 2 : 1), excluded: [] }])) as never, overall: pd2.overall, completeness: pd2.completeness, primaryWeakness: pd2.primaryWeakness, ranked: [] },
        { annualRevenue: answers.annualRevenue, databaseSize: answers.pastCustomerOutreach === 'No usable customer list' ? 'No list' : (answers.pastCustomerOutreach === 'Regular campaigns' ? '1,000-5,000' : '200-1,000'), capacityConfirmed: true },
      ) : null;
      const response = await fetch('/.netlify/functions/audit-submit', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ submissionVersion: 'hidden-profit-v2', experiment_id: ASSESSMENT_EXPERIMENT_ID, variant: 'goal', adaptive_path: goal, leadCapture: lead, answers, scores: { primaryScore: result.score, scoreType: result.scoreType, recoveryScore: goal === 'recover_hidden_profits' ? result.score : null, businessFreedomScore: goal === 'business_freedom' ? result.score : null, aiReadiness: null, exitReadiness: null }, hiddenProfitEstimate: estimate, primaryLeak: topLeak, recommendedMission: mission || { label: result.recommendedMission }, qualification, attribution, consent, pd2: pd2 ? { scores: pd2.categories, overall: pd2.overall, primaryWeakness: pd2.primaryWeakness, scoringVersion: pd2.version } : null, recommendation: pd2Recommendation ? { primary: pd2Recommendation.primary, version: pd2Recommendation.version, confidence: pd2Recommendation.confidence, nextAction: pd2Recommendation.nextAction } : null, consentText: CONSENT_TEXT, consentTimestamp: new Date().toISOString() }) });
      const body = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(body.error || 'Unable to save your assessment');
      window.sessionStorage.setItem('laos-hidden-profit-quiz', JSON.stringify({ lead, answers, assessmentVariant: 'goal', goal, pd2: pd2 ? { scores: pd2.categories, overall: pd2.overall, primaryWeakness: pd2.primaryWeakness } : null, recommendedPackage: pd2Recommendation?.primary ?? null, score: result.score, scoreType: result.scoreType, scoreLabel: result.label, recommendedMission: result.recommendedMission, reportUrl: typeof body.reportUrl === 'string' ? body.reportUrl : null }));
      navigate('/hidden-profit/results');
    } catch (submissionError) { console.error('Goal-routed assessment submission failed:', submissionError); setError('We could not save your assessment yet. Please try again.'); }
    finally { setSubmitting(false); }
  };

  return <div className="min-h-[80vh] bg-page text-ink"><div className="mx-auto max-w-3xl px-4 pb-20 pt-6 sm:px-6 lg:px-8"><div className="mb-8 flex items-center justify-between"><Link to="/hidden-profit" className="inline-flex items-center gap-3 text-sm font-semibold tracking-[0.2em] text-ink-soft uppercase"><span className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface"><img src="/lillian-mark.png" alt="Lillian Management" className="brand-mark h-6 w-6 object-contain" /></span>Lillian Management</Link><Link to="/hidden-profit" className="text-sm text-ink-soft">← Exit</Link></div><div className="mb-8"><div className="mb-2 flex items-center justify-between text-xs text-ink-faint"><span>{isContact ? 'Results setup' : `Question ${index + 1} of ${total}`}</span><span>{goal === 'business_freedom' ? 'Business Freedom path' : goal === 'recover_hidden_profits' ? 'Hidden Profit Recovery path' : 'Choose your path'}</span></div><div className="h-2 overflow-hidden rounded-full bg-surface"><div className="h-full rounded-full bg-accent transition-all" style={{ width: `${Math.min(100, ((index + 1) / total) * 100)}%` }} /></div></div>{isContact ? <section className="rounded-2xl border border-line bg-page p-6 sm:p-8"><p className="mb-3 text-xs font-semibold  text-accent">Your one-score result is ready</p><h1 className="text-3xl font-bold text-ink">Where should we send your result?</h1><div className="mt-6 grid gap-4 sm:grid-cols-2"><input className="rounded-xl border border-line bg-page px-4 py-3 text-ink" placeholder="First name" value={lead.firstName} onChange={(e) => setLead({ ...lead, firstName: e.target.value })} /><input className="rounded-xl border border-line bg-page px-4 py-3 text-ink" placeholder="Last name" value={lead.lastName} onChange={(e) => setLead({ ...lead, lastName: e.target.value })} /><input className="rounded-xl border border-line bg-page px-4 py-3 text-ink sm:col-span-2" placeholder="Company name" value={lead.companyName} onChange={(e) => setLead({ ...lead, companyName: e.target.value })} /><input className="rounded-xl border border-line bg-page px-4 py-3 text-ink sm:col-span-2" type="email" placeholder="Work email" value={lead.email} onChange={(e) => setLead({ ...lead, email: e.target.value })} /><input className="rounded-xl border border-line bg-page px-4 py-3 text-ink" placeholder="Phone (10-digit US number required)" type="tel" inputMode="numeric" autoComplete="tel" required aria-label="Phone number (10-digit US number required)" value={lead.phone} onChange={(e) => setLead({ ...lead, phone: e.target.value })} /><p className="text-xs text-ink-faint sm:col-span-2">Required. Enter a valid 10-digit US phone number only. Example: 3125550123.</p><input className="rounded-xl border border-line bg-page px-4 py-3 text-ink" placeholder="Website (optional)" value={lead.website} onChange={(e) => setLead({ ...lead, website: e.target.value })} /></div><label className="mt-5 flex gap-3 text-sm text-ink-soft"><input type="checkbox" checked={consent.resultsEmail} onChange={(e) => setConsent({ ...consent, resultsEmail: e.target.checked })} className="mt-1" /><span>I agree to receive my Hidden Profit Check-Up results by email from Lillian Management LLC.</span></label><label className="mt-3 flex gap-3 text-sm text-ink-soft"><input type="checkbox" checked={consent.sms} onChange={(e) => setConsent({ ...consent, sms: e.target.checked })} className="mt-1" /><span>I agree to receive SMS messages. (Optional)</span></label></section> : <section className="rounded-2xl border border-line bg-page p-6 sm:p-8"><p className="mb-3 text-xs font-semibold  text-accent">Interactive Hidden Profit Check-Up</p><h1 className="text-3xl font-bold text-ink">{current.title}</h1><div className="mt-8 space-y-3">{current.options.map((option) => <button key={option} type="button" onClick={() => { setAnswers((prev) => ({ ...prev, [current.field]: option })); setError(''); }} className={`flex w-full items-center justify-between rounded-xl border px-4 py-4 text-left transition ${answers[current.field] === option ? 'border-accent bg-raise text-ink' : 'border-line bg-page text-ink-soft hover:border-accent'}`}><span>{option}</span>{answers[current.field] === option && <CheckCircle2 className="h-5 w-5 text-accent" />}</button>)}</div></section>}{error && <p className="mt-4 rounded-xl border border-danger/35 bg-danger/10 px-4 py-3 text-sm text-danger">{error}</p>}<div className="mt-6 flex justify-between"><button type="button" onClick={() => setIndex((value) => Math.max(0, value - 1))} disabled={index === 0} className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 text-sm text-ink-soft disabled:opacity-40"><ArrowLeft className="h-4 w-4" />Back</button><button type="button" onClick={isContact ? submit : advance} disabled={submitting} className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-ink disabled:opacity-60">{isContact ? (submitting ? 'Saving Results…' : 'See My One Score') : 'Continue'}<ArrowRight className="h-4 w-4" /></button></div></div></div>;
}
