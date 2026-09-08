import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Search } from 'lucide-react';
import { trackEvent } from '../lib/analytics';
import { trackFunnelLeadCaptured, trackFunnelStart, trackQuizCompleted, trackQuizStepCompleted } from '../lib/funnelAnalytics';
import { getUtmForAnalytics } from '../lib/utmUtils';
import { calculateDollarEstimates, calculateExitReadinessScore, calculateHiddenProfitEstimate, getPrimaryLeak, getTopMissions } from '../lib/scoreUtils';
import { calculateQualification } from '../lib/qualificationUtils';
import { ASSESSMENT_EXPERIMENT_ID } from '../lib/assessmentExperiment';
import { calculateHiddenProfitRecoveryScore, normalizeAdaptiveAnswers } from '../lib/adaptiveScoring';

const STORAGE_KEY = 'lillian-hidden-profit-adaptive-quiz';
const RESULT_STORAGE_KEY = 'laos-hidden-profit-quiz';

interface LeadCapture { firstName: string; companyName: string; email: string; phone: string; website: string }
interface Consent { resultsEmail: boolean; sms: boolean; call: boolean }
type Path = 'lead_capture' | 'database_reactivation' | 'owner_independence';
type Stage = 'universal' | 'branch' | 'decision' | 'depth' | 'contact';
type Answer = { field: string; label: string; options: string[]; multi?: boolean };

type Answers = Record<string, string> & { toolsUsed?: string[] };

const UNIVERSAL: Answer[] = [
  { field: 'mostImportant', label: 'What matters most to you right now?', options: ['Increase profit in the next 6–12 months', 'Capture more existing opportunities', 'Reduce chaos and get my time back', 'Get the business ready to sell', 'I am not sure — show me where to look'] },
  { field: 'industry', label: 'What type of business do you run?', options: ['HVAC', 'Plumbing', 'Electrical', 'Roofing', 'Landscaping', 'Other'] },
  { field: 'revenueRange', label: 'What is your approximate annual revenue?', options: ['< $500k', '$500k – $1M', '$1M – $3M', '$3M – $5M', '$5M+'] },
  { field: 'avgLeadsPerMonth', label: 'Approximately how many new customers do you receive each month?', options: ['Fewer than 10', '10–49', '50–99', '100+'] },
  { field: 'missedCallsPercent', label: 'What percentage of calls go unanswered or reach voicemail during business hours?', options: ['< 10%', '10–25%', '25–40%', '40–60%', '60%+'] },
];

const BRANCHES: Record<Path, Answer[]> = {
  lead_capture: [
    { field: 'phoneAnswering', label: 'Who usually answers your phones?', options: ['Owner / family member', 'Office staff / dispatcher', 'Call center / answering service', 'AI / virtual receptionist'] },
    { field: 'leadTracking', label: 'Do you consistently track where customers come from?', options: ['No', 'Sometimes / manually', 'Yes, fully tracked'] },
    { field: 'estimateFollowUp', label: 'What happens after an estimate is sent?', options: ['No follow-up', 'Manual follow-up', 'Automated follow-up'] },
  ],
  database_reactivation: [
    { field: 'pastCustomerOutreach', label: 'How often do you reach out to past customers?', options: ['Never', 'Once per year', 'Multiple times per year'] },
    { field: 'pastCustomerCount', label: 'How many past customers do you have on file?', options: ['< 500', '500 – 2,000', '2,000 – 5,000', '5,000+'] },
    { field: 'estimateFollowUp', label: 'How consistently do you follow up with unsold estimates?', options: ['No follow-up', 'Manual follow-up', 'Automated follow-up'] },
  ],
  owner_independence: [
    { field: 'ownerDependence', label: 'What would happen if you stopped answering calls, texts, and employee questions for two weeks?', options: ['The business would keep running', 'Some decisions would wait for me', 'Operations would slow significantly', 'The business would largely stop'] },
    { field: 'dashboardAccess', label: 'Can you see key numbers in one dashboard today?', options: ['No', 'Kind of', 'Yes'] },
    { field: 'documentOrganization', label: 'How organized are your key documents?', options: ['Everything is easy to find', "We can find most things, but it's scattered", "It's a mess"] },
  ],
};

const DEPTH: Answer[] = [
  { field: 'yearsInBusiness', label: 'How long has the business been operating?', options: ['Less than 3 years', '3–7 years', '7–15 years', '15+ years'] },
  { field: 'ownerDependence', label: 'What would happen if you stopped answering calls, texts, and employee questions for two weeks?', options: ['The business would keep running', 'Some decisions would wait for me', 'Operations would slow significantly', 'The business would largely stop'] },
  { field: 'dashboardAccess', label: 'Can you see key numbers in one dashboard today?', options: ['No', 'Kind of', 'Yes'] },
  { field: 'documentOrganization', label: 'How organized are your key documents?', options: ['Everything is easy to find', "We can find most things, but it's scattered", "It's a mess"] },
  { field: 'businessValueClarity', label: 'How clear are you on what your business is worth today?', options: ['No idea', 'Rough estimate', 'Very clear'] },
  { field: 'exitTimeline', label: 'When would you ideally like to step back or sell?', options: ['Within 1 year', '1–3 years', '3–5 years', '5+ years / not sure'] },
];
const EMPTY_LEAD: LeadCapture = { firstName: '', companyName: '', email: '', phone: '', website: '' };
const EMPTY_CONSENT: Consent = { resultsEmail: false, sms: false, call: false };
const EMPTY_ANSWERS: Answers = { industry: '', revenueRange: '', avgLeadsPerMonth: '', missedCallsPercent: '', mostImportant: '' };
const inputClass = 'w-full rounded-xl border border-[#21424f] bg-[#040b10] px-4 py-3 text-white placeholder-[#4a6776] outline-none transition focus:border-[#69d4ff]';

function choosePath(answers: Answers): Path {
  if (answers.mostImportant === 'Reduce chaos and get my time back' || answers.mostImportant === 'Get the business ready to sell') return 'owner_independence';
  if (answers.mostImportant === 'Capture more existing opportunities' || answers.mostImportant === 'I am not sure — show me where to look') return 'database_reactivation';
  if (answers.missedCallsPercent === '25–40%' || answers.missedCallsPercent === '40–60%' || answers.missedCallsPercent === '60%+') return 'lead_capture';
  return 'database_reactivation';
}

function pathCopy(path: Path): { title: string; description: string } {
  if (path === 'lead_capture') return { title: 'Let’s investigate customer capture', description: 'Your answers suggest the fastest opportunity may be converting more of the demand you already receive.' };
  if (path === 'database_reactivation') return { title: 'Let’s investigate your existing customer base', description: 'Your answers suggest there may be hidden profits in past customers, unsold estimates, or follow-up.' };
  return { title: 'Let’s investigate owner independence', description: 'Your answers suggest the business may be carrying too much operational dependence on you.' };
}

export default function HiddenProfitAdaptiveQuiz(): React.ReactElement {
  const navigate = useNavigate();
  const [stage, setStage] = useState<Stage>('universal');
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Answers>(EMPTY_ANSWERS);
  const [path, setPath] = useState<Path | null>(null);
  const [lead, setLead] = useState<LeadCapture>(EMPTY_LEAD);
  const [consent, setConsent] = useState<Consent>(EMPTY_CONSENT);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    trackFunnelStart('adaptive_variant_b');
    trackEvent('assessment_variant_assigned', { variant: 'b' });
    try {
      const stored = window.sessionStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored) as Partial<{ answers: Answers; lead: LeadCapture; consent: Consent; path: Path }>;
        if (parsed.answers) setAnswers({ ...EMPTY_ANSWERS, ...parsed.answers });
        if (parsed.lead) setLead({ ...EMPTY_LEAD, ...parsed.lead });
        if (parsed.consent) setConsent({ ...EMPTY_CONSENT, ...parsed.consent });
        if (parsed.path) setPath(parsed.path);
      }
    } catch { /* ignore malformed local draft */ }
  }, []);

  useEffect(() => {
    try { window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify({ answers, lead, consent, path })); } catch { /* ignore storage failure */ }
  }, [answers, lead, consent, path]);

  const questions = useMemo(() => stage === 'universal' ? UNIVERSAL : stage === 'depth' ? DEPTH : path ? BRANCHES[path] : [], [stage, path]);
  const currentQuestion = questions[index];
  const stepNumber = stage === 'universal' ? index + 1 : stage === 'branch' ? UNIVERSAL.length + index + 1 : stage === 'decision' ? UNIVERSAL.length + (path ? BRANCHES[path].length : 0) + 1 : stage === 'depth' ? UNIVERSAL.length + (path ? BRANCHES[path].length : 0) + 2 + index : UNIVERSAL.length + (path ? BRANCHES[path].length : 0) + DEPTH.length + 2;
  const totalSteps = UNIVERSAL.length + (path ? BRANCHES[path].length : 3) + DEPTH.length + 2;

  const selectAnswer = (value: string) => {
    if (!currentQuestion) return;
    setAnswers((prev) => ({ ...prev, [currentQuestion.field]: value }));
    setError('');
  };

  const next = () => {
    if (!currentQuestion || !answers[currentQuestion.field]) { setError('Please choose an answer to continue.'); return; }
    trackQuizStepCompleted(stepNumber, totalSteps);
    if (stage === 'universal' && index === UNIVERSAL.length - 1) {
      const nextPath = choosePath(answers);
      setPath(nextPath); setStage('branch'); setIndex(0); trackEvent('adaptive_path_selected', { variant: 'b', path: nextPath }); return;
    }
    if (stage === 'branch' && path && index === BRANCHES[path].length - 1) { setStage('decision'); setIndex(0); return; }
    if (stage === 'depth' && index === DEPTH.length - 1) { setStage('contact'); setIndex(0); return; }
    setIndex((current) => current + 1); setError('');
  };

  const goBack = () => {
    if (stage === 'universal' && index === 0) return;
    if (stage === 'branch' && index === 0) { setStage('universal'); setIndex(UNIVERSAL.length - 1); return; }
    if (stage === 'decision') { setStage('branch'); setIndex(path ? BRANCHES[path].length - 1 : 0); return; }
    if (stage === 'depth') { setStage('decision'); setIndex(0); return; }
    if (stage === 'contact') { setStage('depth'); setIndex(0); return; }
    setIndex((current) => Math.max(0, current - 1));
  };

  const submit = async () => {
    if (!lead.firstName.trim() || !lead.companyName.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email) || !consent.resultsEmail) {
      setError('Please complete your name, company, valid email, and email-results consent.'); return;
    }
    setSubmitting(true); setError('');
    const scoreAnswers = { ...answers } as Record<string, string>;
    const canonicalAnswers = normalizeAdaptiveAnswers(scoreAnswers);
    const exitFields = ['yearsInBusiness', 'revenueRange', 'dashboardAccess', 'documentOrganization', 'businessValueClarity', 'exitTimeline'];
    const recovery = calculateHiddenProfitRecoveryScore(scoreAnswers, path);
    const scores = { aiReadiness: null, recoveryScore: recovery.score, exitReadiness: exitFields.every((field) => Boolean(canonicalAnswers[field])) ? calculateExitReadinessScore(canonicalAnswers) : null };
    const hiddenProfitEstimate = calculateHiddenProfitEstimate(canonicalAnswers);
    const primaryLeak = getPrimaryLeak(canonicalAnswers);
    const recommendedMission = getTopMissions(canonicalAnswers)[0];
    const qualification = calculateQualification(canonicalAnswers, calculateDollarEstimates(canonicalAnswers));
    const attribution = getUtmForAnalytics();
    trackQuizCompleted({ ...answers, ...lead, variant: 'b', adaptivePath: path });
    trackFunnelLeadCaptured({ name: lead.firstName, company: lead.companyName, email: lead.email, variant: 'b', ...attribution });
    try {
      const response = await fetch('/.netlify/functions/audit-submit', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ submissionVersion: 'hidden-profit-v1', experiment_id: ASSESSMENT_EXPERIMENT_ID, variant: 'b', adaptive_path: path, leadCapture: lead, answers: scoreAnswers, scores, hiddenProfitEstimate, primaryLeak, recommendedMission, qualification, attribution, consent, consentText: 'I agree to receive my Hidden Profit Check-Up results by email from Lillian Management LLC. Optional marketing text/call consent is separately selected. Consent is not a condition of purchase. Message frequency varies; message and data rates may apply. Reply STOP to opt out or HELP for help.', consentTimestamp: new Date().toISOString() }) });
      const body = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(body.error || 'Unable to save your assessment');
      window.sessionStorage.setItem(RESULT_STORAGE_KEY, JSON.stringify({ lead, answers: scoreAnswers, consent, assessmentVariant: 'b', adaptivePath: path, recoveryScore: recovery.score, recoveryScoreLabel: recovery.label }));
      navigate(body.mode === 'local-mock' ? '/hidden-profit/results' : `/hidden-profit/results/${body.resultToken}`);
    } catch (submissionError) { console.error('Adaptive Hidden Profit submission failed:', submissionError); setError('We could not save your assessment yet. Please try again.'); }
    finally { setSubmitting(false); }
  };

  const copy = path ? pathCopy(path) : null;
  return (
    <div className="min-h-[80vh] bg-[#03070a] text-[#ebf4f8]">
      <div className="mx-auto max-w-3xl px-4 pb-20 pt-6 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-center justify-between"><Link to="/hidden-profit" className="inline-flex items-center gap-3 text-sm font-semibold tracking-[0.2em] text-[#a5c2cf] uppercase"><span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#032636] bg-[#08131a]"><img src="/Lillian_Head_White_192x192.png" alt="Lillian Management" className="h-6 w-6 object-contain" /></span>Lillian Management</Link><Link to="/hidden-profit" className="text-sm text-[#a5c2cf]">← Exit</Link></div>
        {stage !== 'contact' && <div className="mb-8"><div className="mb-2 flex items-center justify-between text-xs text-[#7a9caa]"><span>Adaptive Check-Up · Question {stepNumber} of {totalSteps}</span><span>{path ? 'Focused path' : 'Starting broad'}</span></div><div className="h-2 overflow-hidden rounded-full bg-[#0d1e26]"><div className="h-full rounded-full bg-[#69d4ff] transition-all" style={{ width: `${Math.min(100, (stepNumber / totalSteps) * 100)}%` }} /></div></div>}

        {stage === 'contact' ? (
          <section className="rounded-2xl border border-[#193341] bg-[#050f15] p-6 sm:p-8"><p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-[#69d4ff]">Preliminary diagnosis ready</p><h1 className="text-3xl font-bold text-white">See your tailored Hidden Profit result</h1><p className="mt-3 text-[#a5c2cf]">We followed the path most relevant to your answers. Add your details to generate the modeled opportunity and recommended first mission.</p><div className="mt-6 grid gap-4 sm:grid-cols-2"><input className={inputClass} placeholder="First name" value={lead.firstName} onChange={(e) => setLead({ ...lead, firstName: e.target.value })} /><input className={inputClass} placeholder="Company name" value={lead.companyName} onChange={(e) => setLead({ ...lead, companyName: e.target.value })} /><input className={`${inputClass} sm:col-span-2`} type="email" placeholder="Work email" value={lead.email} onChange={(e) => setLead({ ...lead, email: e.target.value })} /><input className={inputClass} placeholder="Phone (optional)" value={lead.phone} onChange={(e) => setLead({ ...lead, phone: e.target.value })} /><input className={inputClass} placeholder="Website (optional)" value={lead.website} onChange={(e) => setLead({ ...lead, website: e.target.value })} /></div><label className="mt-5 flex cursor-pointer items-start gap-3 text-sm text-[#cad8df]"><input type="checkbox" checked={consent.resultsEmail} onChange={(e) => setConsent({ ...consent, resultsEmail: e.target.checked })} className="mt-1" /><span>I agree to receive my Hidden Profit Check-Up results by email from Lillian Management LLC. <Link to="/privacy" className="text-[#69d4ff] underline">Privacy Policy</Link> and <Link to="/terms" className="text-[#69d4ff] underline">Terms of Service</Link> apply.</span></label><label className="mt-3 flex cursor-pointer items-start gap-3 text-sm text-[#cad8df]"><input type="checkbox" checked={consent.sms} onChange={(e) => setConsent({ ...consent, sms: e.target.checked })} className="mt-1" /><span>Optional SMS consent: By providing your phone number, you agree to receive SMS (e.g., Marketing, Customer Care) from Lillian Management LLC. Message frequency may vary. Standard Message and Data Rates may apply. Reply STOP to opt out. Reply HELP for help. <Link to="/privacy" className="text-[#69d4ff] underline">Privacy Policy</Link> and <Link to="/terms" className="text-[#69d4ff] underline">Terms of Service</Link> apply.</span></label></section>
        ) : stage === 'decision' ? (
          <section className="rounded-2xl border border-[#0f4f6b] bg-[#032636] p-6 sm:p-8"><p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-[#69d4ff]">Preliminary direction found</p><h1 className="text-3xl font-bold text-white">{copy?.title}</h1><p className="mt-4 text-[#a5c2cf]">{copy?.description}</p><p className="mt-4 text-sm text-[#7a9caa]">You can see your preliminary result now, or answer one more question to improve the estimate and recommendation.</p><div className="mt-7 flex flex-col gap-3 sm:flex-row"><button type="button" onClick={() => setStage('contact')} className="inline-flex items-center justify-center gap-2 rounded-full bg-[#69d4ff] px-6 py-3 text-sm font-semibold text-[#03131b]">See My Result<ArrowRight className="h-4 w-4" /></button><button type="button" onClick={() => { trackEvent('adaptive_deeper_selected', { variant: 'b', path }); setStage('depth'); setIndex(0); }} className="inline-flex items-center justify-center gap-2 rounded-full border border-[#69d4ff] px-6 py-3 text-sm font-semibold text-[#d2ecf6]">Dig Deeper<ArrowRight className="h-4 w-4" /></button></div></section>
        ) : (
          <section className="rounded-2xl border border-[#193341] bg-[#050f15] p-6 sm:p-8"><p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-[#69d4ff]">{copy ? copy.title : 'Start broad'}</p><h1 className="text-3xl font-bold text-white">{currentQuestion?.label ?? 'What is happening inside your business?'}</h1><p className="mt-4 text-sm leading-6 text-[#7a9caa]">{copy?.description ?? 'Choose the answer that best describes what is happening today. We will ask deeper questions only where your answers suggest there may be a meaningful opportunity.'}</p><div className="mt-8 space-y-3">{currentQuestion?.options.map((option) => <button key={option} type="button" onClick={() => selectAnswer(option)} className={`flex w-full items-center justify-between rounded-xl border px-4 py-4 text-left transition ${answers[currentQuestion.field] === option ? 'border-[#69d4ff] bg-[#022e41] text-white' : 'border-[#21424f] bg-[#040b10] text-[#cad8df] hover:border-[#69d4ff]'}`}><span>{option}</span>{answers[currentQuestion.field] === option && <CheckCircle2 className="h-5 w-5 text-[#69d4ff]" />}</button>)}</div></section>
        )}
        {error && <p className="mt-4 rounded-xl border border-[#5a2f3f] bg-[#1a0d12] px-4 py-3 text-sm text-[#ffb5c8]" role="alert">{error}</p>}
        <div className="mt-6 flex justify-between"><button type="button" onClick={goBack} disabled={stage === 'universal' && index === 0} className="inline-flex items-center gap-2 rounded-full border border-[#21424f] px-5 py-3 text-sm text-[#9fc5d6] disabled:opacity-40"><ArrowLeft className="h-4 w-4" />Back</button>{stage === 'contact' ? <button type="button" onClick={submit} disabled={submitting} className="inline-flex items-center gap-2 rounded-full bg-[#69d4ff] px-6 py-3 text-sm font-semibold text-[#03131b] disabled:opacity-60">{submitting ? 'Saving Results…' : 'See My Results'}<Search className="h-4 w-4" /></button> : <button type="button" onClick={next} className="inline-flex items-center gap-2 rounded-full bg-[#69d4ff] px-6 py-3 text-sm font-semibold text-[#03131b]">Continue<ArrowRight className="h-4 w-4" /></button>}</div>
      </div>
    </div>
  );
}
