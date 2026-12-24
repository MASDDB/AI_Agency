import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { calculateGoalScore } from '../lib/goalAssessmentScoring';
import { derivePd2Scores } from '../lib/pd2Derived';
import { recommendPackage } from '../lib/profitDetectiveRecommender';
import { avgTicketFromAnswer, databaseEvidenceFromAnswer, databaseEvidenceFromCountAnswer, openEstimatesFromAnswer } from '../lib/offerRouting';
import { calculateHiddenProfitEstimateV2, primaryLeverRange, missionForLever } from '../lib/hiddenProfitModelV2';
import { questionsFor, goalFromAnswer, capacityConfirmedFromAnswer } from '../lib/assessmentQuestions';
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
type Answers = Record<string, string>;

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
  const [slowSubmit, setSlowSubmit] = useState(false);
  const goal = goalFromAnswer(answers.goal);
  const questions = useMemo(() => questionsFor(goal), [goal]);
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
    setSubmitting(true); setError(''); setSlowSubmit(false);
    // Never leave the button spinning forever: say something after four seconds,
    // and give up with a real message rather than an indefinite "Saving Results".
    const slowTimer = window.setTimeout(() => setSlowSubmit(true), 4000);
    const controller = new AbortController();
    const abortTimer = window.setTimeout(() => controller.abort(), 45000);
    const result = calculateGoalScore(answers, goal);
    // The recovery branch models a recoverable profit range from live answers.
    // The freedom branch does not: a transferability score is not a recovery
    // leak, so it carries no dollar estimate and no leak label into the record.
    const isRecovery = goal === 'recover_hidden_profits';
    const model = isRecovery ? calculateHiddenProfitEstimateV2(answers) : null;
    const estimate = model ? { annualLow: model.annualLow, annualHigh: model.annualHigh, confidenceLabel: model.confidenceLabel, breakdown: model.breakdown } : null;
    const headline = model ? primaryLeverRange(model) : null;
    const topLeak = headline ? { id: model!.primaryLeverId ?? '', title: headline.title, annualLow: headline.low, annualHigh: headline.high } : null;
    const qualification = calculateQualification(answers, calculateDollarEstimates(answers));
    const attribution = getUtmForAnalytics();
    trackQuizCompleted({ ...answers, ...lead, goal, scoreType: result.scoreType });
    trackFunnelLeadCaptured({ name: lead.firstName, company: lead.companyName, email: lead.email, goal, ...attribution });
    try {
      const pd2 = isRecovery ? derivePd2Scores(answers) : null;
      // Category shapes are passed through exactly as derived. No invented
      // validCount, and capacity is NOT confirmed here: the live quiz never asks
      // about capacity, so the Dominator rule cannot fire on an unvalidated
      // assumption. Capacity is confirmed on the review call instead.
      // Routing follows the ratified ladder (§5, C27) on BOTH branches. The old
      // call invented a database band from the outreach answer and skipped the
      // freedom branch entirely; the band now comes from evidence the answer
      // actually contains, and an unknown database stays unknown.
      const pd2Recommendation = recommendPackage(
        {
          version: 'pd2-derived',
          categories: (pd2?.categories ?? {
            acquisition: { score: null, band: '' },
            conversion: { score: null, band: '' },
            monetization: { score: null, band: '' },
          }) as never,
          overall: pd2?.overall ?? 0,
          completeness: pd2?.completeness ?? 'provisional',
          primaryWeakness: pd2?.primaryWeakness ?? 'acquisition',
          ranked: [],
        },
        {
          goal: goal ?? 'recover_hidden_profits',
          freedomScore: goal === 'business_freedom' ? result.score : null,
          annualRevenue: answers.annualRevenue,
          capacityConfirmed: capacityConfirmedFromAnswer(answers.capacityNextMonth),
          // The count is direct evidence; the outreach answer is the fallback for
          // respondents who skipped it or answered before this question existed.
          openEstimates: openEstimatesFromAnswer(answers.openEstimateCount),
          avgTicket: avgTicketFromAnswer(answers.averageTicket),
          databaseEvidence: (() => {
            const fromCount = databaseEvidenceFromCountAnswer(answers.pastCustomerCount);
            return fromCount === 'unknown' ? databaseEvidenceFromAnswer(answers.pastCustomerOutreach) : fromCount;
          })(),
        },
      );
      // The mission follows the modeled dollars: the lever carrying the most
      // recoverable profit names the next move. Falls back to the score's
      // authored mission when nothing could be modeled.
      // S18: the mission names the routed offer's work; the modelled range beside
      // it is why the business should look. Offering the commission on open
      // quotes while naming missed calls was the defect this replaces.
      const missionLabel = missionForRoute(
        pd2Recommendation?.primary ?? null,
        isRecovery ? missionForLever(model!, result.recommendedMission) : result.recommendedMission,
      );
      const storedEstimate = estimate ?? { annualLow: 0, annualHigh: 0, confidenceLabel: 'Not modeled on the Business Freedom path', breakdown: [] };
      const response = await fetch('/.netlify/functions/audit-submit', { method: 'POST', headers: { 'Content-Type': 'application/json' }, signal: controller.signal, body: JSON.stringify({ submissionVersion: 'hidden-profit-v2', experiment_id: ASSESSMENT_EXPERIMENT_ID, variant: 'goal', adaptive_path: goal, leadCapture: lead, answers, scores: { primaryScore: result.score, scoreType: result.scoreType, recoveryScore: goal === 'recover_hidden_profits' ? result.score : null, businessFreedomScore: goal === 'business_freedom' ? result.score : null, aiReadiness: null, exitReadiness: null }, hiddenProfitEstimate: storedEstimate, primaryLeak: topLeak, recommendedMission: { label: missionLabel }, qualification, attribution, consent, pd2: pd2 ? { scores: pd2.categories, overall: pd2.overall, primaryWeakness: pd2.primaryWeakness, scoringVersion: pd2.version } : null, recommendation: pd2Recommendation ? { primary: pd2Recommendation.primary, version: pd2Recommendation.version, confidence: pd2Recommendation.confidence, nextAction: pd2Recommendation.nextAction } : null, consentText: CONSENT_TEXT, consentTimestamp: new Date().toISOString(), estimateModel: model?.modelVersion ?? null }) });
      const body = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(body.error || 'Unable to save your assessment');
      window.sessionStorage.setItem('laos-hidden-profit-quiz', JSON.stringify({ lead, answers, assessmentVariant: 'goal', goal, pd2: pd2 ? { scores: pd2.categories, overall: pd2.overall, primaryWeakness: pd2.primaryWeakness } : null, recommendedPackage: pd2Recommendation?.primary ?? null, score: result.score, scoreType: result.scoreType, scoreLabel: result.label, recommendedMission: missionLabel, hiddenProfitEstimate: storedEstimate, estimateModel: model?.modelVersion ?? null, reportUrl: typeof body.reportUrl === 'string' ? body.reportUrl : null }));
      navigate('/hidden-profit/results');
    } catch (submissionError) {
      console.error('Goal-routed assessment submission failed:', submissionError);
      const aborted = submissionError instanceof DOMException && submissionError.name === 'AbortError';
      setError(aborted
        ? 'That is taking longer than it should. Your answers are still here — press See My Result again.'
        : 'We could not save your assessment yet. Please try again.');
    }
    finally { window.clearTimeout(slowTimer); window.clearTimeout(abortTimer); setSubmitting(false); setSlowSubmit(false); }
  };

  return <div className="min-h-[80vh] bg-page text-ink"><div className="mx-auto max-w-3xl px-4 pb-20 pt-6 sm:px-6 lg:px-8"><div className="mb-8 flex items-center justify-between"><Link to="/hidden-profit" className="inline-flex items-center gap-3 text-sm font-semibold tracking-[0.2em] text-ink-soft uppercase"><span className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface"><img src="/lillian-mark.png" alt="Lillian Management" className="brand-mark h-6 w-6 object-contain" /></span>Lillian Management</Link><Link to="/hidden-profit" className="text-sm text-ink-soft">← Exit</Link></div><div className="mb-8"><div className="mb-2 flex items-center justify-between text-xs text-ink-faint"><span>{isContact ? 'Results setup' : `Question ${index + 1} of ${total}`}</span><span>{goal === 'business_freedom' ? 'Business Freedom path' : goal === 'recover_hidden_profits' ? 'Hidden Profit Recovery path' : 'Choose your path'}</span></div><div className="h-2 overflow-hidden rounded-full bg-surface"><div className="h-full rounded-full bg-accent transition-all" style={{ width: `${Math.min(100, ((index + 1) / total) * 100)}%` }} /></div></div>{isContact ? <section className="rounded-2xl border border-line bg-page p-6 sm:p-8"><p className="mb-3 text-xs font-semibold  text-accent">Your result is ready</p><h1 className="text-3xl font-bold text-ink">Where should we send your result?</h1><div className="mt-6 grid gap-4 sm:grid-cols-2"><input className="rounded-xl border border-line bg-page px-4 py-3 text-ink" placeholder="First name" value={lead.firstName} onChange={(e) => setLead({ ...lead, firstName: e.target.value })} /><input className="rounded-xl border border-line bg-page px-4 py-3 text-ink" placeholder="Last name" value={lead.lastName} onChange={(e) => setLead({ ...lead, lastName: e.target.value })} /><input className="rounded-xl border border-line bg-page px-4 py-3 text-ink sm:col-span-2" placeholder="Company name" value={lead.companyName} onChange={(e) => setLead({ ...lead, companyName: e.target.value })} /><input className="rounded-xl border border-line bg-page px-4 py-3 text-ink sm:col-span-2" type="email" placeholder="Work email" value={lead.email} onChange={(e) => setLead({ ...lead, email: e.target.value })} /><input className="rounded-xl border border-line bg-page px-4 py-3 text-ink" placeholder="Phone (10-digit US number required)" type="tel" inputMode="numeric" autoComplete="tel" required aria-label="Phone number (10-digit US number required)" value={lead.phone} onChange={(e) => setLead({ ...lead, phone: e.target.value })} /><p className="text-xs text-ink-faint sm:col-span-2">Required. Enter a valid 10-digit US phone number only. Example: 3125550123.</p><input className="rounded-xl border border-line bg-page px-4 py-3 text-ink" placeholder="Website (optional)" value={lead.website} onChange={(e) => setLead({ ...lead, website: e.target.value })} /></div><label className="mt-5 flex gap-3 text-sm text-ink-soft"><input type="checkbox" checked={consent.resultsEmail} onChange={(e) => setConsent({ ...consent, resultsEmail: e.target.checked })} className="mt-1" /><span>I agree to receive my Hidden Profit Check-Up results by email from Lillian Management LLC.</span></label><label className="mt-3 flex gap-3 text-sm text-ink-soft"><input type="checkbox" checked={consent.sms} onChange={(e) => setConsent({ ...consent, sms: e.target.checked })} className="mt-1" /><span>I agree to receive SMS messages. (Optional)</span></label></section> : <section className="rounded-2xl border border-line bg-page p-6 sm:p-8"><p className="mb-3 text-xs font-semibold  text-accent">Interactive Hidden Profit Check-Up</p><h1 className="text-3xl font-bold text-ink">{current.title}</h1><div className="mt-8 space-y-3">{current.options.map((option) => <button key={option} type="button" onClick={() => { setAnswers((prev) => ({ ...prev, [current.field]: option })); setError(''); }} className={`flex w-full items-center justify-between rounded-xl border px-4 py-4 text-left transition ${answers[current.field] === option ? 'border-accent bg-raise text-ink' : 'border-line bg-page text-ink-soft hover:border-accent'}`}><span>{option}</span>{answers[current.field] === option && <CheckCircle2 className="h-5 w-5 text-accent" />}</button>)}</div></section>}{error && <p className="mt-4 rounded-xl border border-danger/35 bg-danger/10 px-4 py-3 text-sm text-danger">{error}</p>}{submitting && slowSubmit && !error && <p className="mt-4 text-sm text-ink-soft">Still saving — this can take a few seconds. Keep this tab open.</p>}<div className="mt-6 flex justify-between"><button type="button" onClick={() => setIndex((value) => Math.max(0, value - 1))} disabled={index === 0} className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 text-sm text-ink-soft disabled:opacity-40"><ArrowLeft className="h-4 w-4" />Back</button><button type="button" onClick={isContact ? submit : advance} disabled={submitting} className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-ink disabled:opacity-60">{isContact ? (submitting ? 'Saving Results…' : 'See My Result') : 'Continue'}<ArrowRight className="h-4 w-4" /></button></div></div></div>;
}
