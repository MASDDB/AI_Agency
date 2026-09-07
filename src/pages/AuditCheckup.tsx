import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  calculateAiReadinessScore,
  calculateExitReadinessScore,
  calculateHiddenProfitEstimate,
  getPrimaryLeak,
  getTopMissions,
  getMissionScores,
  getScoreStatus,
  getExitScoreStatus,
} from '../lib/scoreUtils';
import type {
  HiddenProfitEstimate,
  PrimaryLeak,
  RecommendedMission,
  ScoreStatus,
} from '../lib/scoreUtils';

// ─────────────────────────────────────────────────────────────────────────────
// Constants
// ─────────────────────────────────────────────────────────────────────────────

const BOOKING_URL = 'https://cal.com/derrick-barnett-kxiqoc/30min';

const INDUSTRIES = ['HVAC', 'Plumbing', 'Electrical', 'Roofing', 'Landscaping', 'General Contracting', 'Other'];
const REVENUE_RANGES = ['< $500k', '$500k – $1M', '$1M – $3M', '$3M – $5M', '$5M+'];
const YEARS_OPTIONS = ['<3', '3–7', '7–15', '15+'];
const MISSED_CALLS_OPTIONS = ['< 10%', '10–25%', '25–40%', '40–60%', '60%+'];
const PAST_CUSTOMER_COUNTS = ['< 500', '500 – 2,000', '2,000 – 5,000', '5,000+'];
const EXIT_TIMELINE_OPTIONS = ['Within 1 year', '1–3 years', '3–5 years', '5+ years / not sure'];

const FAQ_ITEMS = [
  { q: 'What exactly is Legacy Architect OS?', a: 'Legacy Architect OS is an AI-powered operating system for service businesses. It combines the Hidden Profit + Exit Audit, mission-based automations, and a practical dashboard to plug profit leaks and build a business that is easier to run and easier to transfer or sell.' },
  { q: 'Who is Legacy Architect OS for?', a: 'It is built for local service owners in HVAC, plumbing, electrical, roofing, and similar trades who are busy and profitable but still too owner-dependent.' },
  { q: 'Do I need to be technical to use it?', a: 'No. The experience is plain-English and guided. If you can manage texts, emails, and a calendar, you can run missions successfully.' },
  { q: 'How fast will I see results?', a: 'Most owners see early wins in 30 to 60 days from Cash-Boost or AI Reception. Exit-readiness and data-room gains generally compound over 3 to 12 months.' },
  { q: 'What is the Hidden Profit + Exit Audit?', a: 'A 15 to 20 minute check-up that scores AI Readiness and Exit Readiness, highlights major leaks, and recommends your top missions in priority order.' },
  { q: 'Can I start with one mission only?', a: 'Yes. Many owners start with a single mission, prove ROI, then activate the second mission once operations are ready.' },
  { q: 'Is this compliant for outreach?', a: 'The workflows are designed to support compliant outreach patterns and opt-out handling. You still need to follow local laws and only contact people you are allowed to contact.' },
  { q: 'Does this replace my CPA, lawyer, or broker?', a: 'No. It makes their job easier by organizing your numbers, documentation, and operating story.' },
  { q: 'What happens after trial?', a: 'You choose a paid plan or export key insights and reports. Your data is not held hostage.' },
  { q: 'Can I use this if I never plan to sell?', a: 'Yes. The same systems that improve exit value also reduce daily chaos and increase owner freedom.' },
];

const MISSION_CARDS = [
  { title: 'Cash-Boost', body: 'Re-activate past customers, stale quotes, and old customers into booked jobs.' },
  { title: 'AI Reception', body: 'Stop losing revenue to missed calls with 24/7 qualification and booking.' },
  { title: 'Reviews & Reputation', body: 'Trigger review requests at the right moment and improve trust at scale.' },
  { title: 'Buyer-Ready Data Room', body: 'Organize financials, SOPs, contracts, and documentation buyers expect.' },
];

const SCORE_BULLETS = [
  'AI Readiness baseline with your fastest automation opportunities',
  'Exit Readiness baseline with top de-risking priorities',
  'Mission order ranked by expected speed-to-impact',
  'A practical 90-day action sequence to execute with your team',
];

// ─────────────────────────────────────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────────────────────────────────────

interface AuditAnswers {
  industry: string;
  revenueRange: string;
  fieldTechsCount: string;
  yearsInBusiness: string;
  avgLeadsPerMonth: string;
  phoneAnswering: string;
  missedCallsPercent: string;
  leadTracking: string;
  estimateFollowUp: string;
  pastCustomerOutreach: string;
  pastCustomerCount: string;
  toolsUsed: string[];
  dashboardAccess: string;
  documentOrganization: string;
  exitTimeline: string;
  businessValueClarity: string;
  mostImportant: string;
  [key: string]: unknown;
}

interface LeadCapture {
  firstName: string;
  companyName: string;
  email: string;
  phone: string;
  website: string;
}

interface ScoreResult {
  aiReadiness: number;
  exitReadiness: number;
}

interface DebriefUrlArgs {
  leadCapture: LeadCapture;
  primaryLeak: PrimaryLeak | null;
  hiddenProfitEstimate: HiddenProfitEstimate | null;
}

// ─────────────────────────────────────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────────────────────────────────────

function formatCurrency(value: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value || 0);
}

function buildDebriefUrl({ leadCapture, primaryLeak, hiddenProfitEstimate }: DebriefUrlArgs): string {
  const params = new URLSearchParams();
  if (leadCapture.firstName) params.set('name', leadCapture.firstName);
  if (leadCapture.companyName) params.set('company', leadCapture.companyName);
  if (leadCapture.email) params.set('email', leadCapture.email);
  if (leadCapture.website) params.set('website', leadCapture.website);
  if (primaryLeak?.id) params.set('primary_leak', primaryLeak.id);
  if (hiddenProfitEstimate?.annualLow) params.set('profit_low', String(hiddenProfitEstimate.annualLow));
  if (hiddenProfitEstimate?.annualHigh) params.set('profit_high', String(hiddenProfitEstimate.annualHigh));
  const query = params.toString();
  return query ? `${BOOKING_URL}?${query}` : BOOKING_URL;
}

const SERIF_STYLE: React.CSSProperties = { fontFamily: "'Cormorant Garamond', 'Times New Roman', serif" };

// ─────────────────────────────────────────────────────────────────────────────
// Main Component
// ─────────────────────────────────────────────────────────────────────────────

type View = 'landing' | 'quiz' | 'results';

export default function AuditCheckup(): React.ReactElement {
  const navigate = useNavigate();
  const [view, setView] = useState<View>('landing');
  const [isLoading, setIsLoading] = useState(false);
  const [submissionError, setSubmissionError] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<number>(0);

  // Quiz state
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [leadCapture, setLeadCapture] = useState<LeadCapture>({
    firstName: '',
    companyName: '',
    email: '',
    phone: '',
    website: '',
  });
  const [answers, setAnswers] = useState<AuditAnswers>({
    industry: '',
    revenueRange: '',
    fieldTechsCount: '',
    yearsInBusiness: '',
    avgLeadsPerMonth: '',
    phoneAnswering: '',
    missedCallsPercent: '',
    leadTracking: '',
    estimateFollowUp: '',
    pastCustomerOutreach: '',
    pastCustomerCount: '',
    toolsUsed: [],
    dashboardAccess: '',
    documentOrganization: '',
    exitTimeline: '',
    businessValueClarity: '',
    mostImportant: '',
  });

  // Results state
  const [scores, setScores] = useState<ScoreResult | null>(null);
  const [recommendedMissions, setRecommendedMissions] = useState<RecommendedMission[]>([]);
  const [hiddenProfitEstimate, setHiddenProfitEstimate] = useState<HiddenProfitEstimate | null>(null);
  const [primaryLeak, setPrimaryLeak] = useState<PrimaryLeak | null>(null);

  useEffect(() => {
    if (view === 'quiz' || view === 'results') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [view]);

  const handleInputChange = useCallback((field: string, value: string): void => {
    setAnswers((prev) => ({ ...prev, [field]: value }));
  }, []);

  const handleLeadCaptureChange = useCallback((field: string, value: string): void => {
    setLeadCapture((prev) => ({ ...prev, [field]: value } as LeadCapture));
  }, []);

  const handleCheckboxChange = useCallback((field: string, value: string, checked: boolean): void => {
    setAnswers((prev) => {
      const currentValues = Array.isArray(prev[field]) ? prev[field] as string[] : [];
      if (checked) {
        return { ...prev, [field]: [...currentValues, value] };
      }
      return { ...prev, [field]: currentValues.filter((v) => v !== value) };
    });
  }, []);

  const validateStep = (step: number): boolean => {
    switch (step) {
      case 0:
        return Boolean(leadCapture.firstName && leadCapture.companyName && leadCapture.email);
      case 1:
        return Boolean(answers.industry && answers.revenueRange && answers.fieldTechsCount && answers.yearsInBusiness);
      case 2:
        return Boolean(answers.avgLeadsPerMonth && answers.phoneAnswering && answers.missedCallsPercent && answers.leadTracking);
      case 3:
        return Boolean(answers.estimateFollowUp && answers.pastCustomerOutreach && answers.pastCustomerCount);
      case 4:
        return answers.toolsUsed.length > 0 && Boolean(answers.dashboardAccess && answers.documentOrganization);
      case 5:
        return Boolean(answers.exitTimeline && answers.businessValueClarity && answers.mostImportant);
      default:
        return true;
    }
  };

  const calculateResults = async (): Promise<void> => {
    setIsLoading(true);
    setSubmissionError(null);
    const scoreAnswers = answers as unknown as Record<string, string>;
    const aiReadiness = calculateAiReadinessScore(scoreAnswers);
    const exitReadiness = calculateExitReadinessScore(scoreAnswers);
    const missions = getTopMissions(scoreAnswers);
    const profitEstimate = calculateHiddenProfitEstimate(scoreAnswers);
    const topLeak = getPrimaryLeak(scoreAnswers);
    const missionScores = getMissionScores(scoreAnswers);

    setScores({ aiReadiness, exitReadiness });
    setRecommendedMissions(missions);
    setHiddenProfitEstimate(profitEstimate);
    setPrimaryLeak(topLeak);

    try {
      const response = await fetch('/.netlify/functions/audit-submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          leadCapture,
          answers,
          scores: { aiReadiness, exitReadiness, missionScores },
          hiddenProfitEstimate: profitEstimate,
          primaryLeak: topLeak,
        }),
      });
      if (!response.ok) {
        const body = await response.json().catch(() => ({}));
        throw new Error(body.error || 'Audit submission failed');
      }
    } catch (error) {
      console.error('Audit submission failed:', error);
      setSubmissionError('Your results are ready, but we could not save your audit details. Please mention this when booking your debrief.');
    } finally {
      setView('results');
      setIsLoading(false);
    }
  };

  const handleNext = (): void => {
    if (validateStep(currentStep)) {
      if (currentStep < 5) {
        setCurrentStep(currentStep + 1);
      } else {
        calculateResults();
      }
    } else {
      alert('Please fill in all required fields before continuing.');
    }
  };

  const handleBack = (): void => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const startQuiz = (): void => {
    setView('quiz');
    setCurrentStep(0);
  };

  const startNewAudit = (): void => {
    setAnswers({
      industry: '',
      revenueRange: '',
      fieldTechsCount: '',
      yearsInBusiness: '',
      avgLeadsPerMonth: '',
      phoneAnswering: '',
      missedCallsPercent: '',
      leadTracking: '',
      estimateFollowUp: '',
      pastCustomerOutreach: '',
      pastCustomerCount: '',
      toolsUsed: [],
      dashboardAccess: '',
      documentOrganization: '',
      exitTimeline: '',
      businessValueClarity: '',
      mostImportant: '',
    });
    setLeadCapture({ firstName: '', companyName: '', email: '', phone: '', website: '' });
    setCurrentStep(0);
    setSubmissionError(null);
    setScores(null);
    setRecommendedMissions([]);
    setHiddenProfitEstimate(null);
    setPrimaryLeak(null);
  };

  // ── Render ────────────────────────────────────────────────────────────────────
  if (view === 'results') {
    return (
      <ResultsView
        leadCapture={leadCapture}
        scores={scores}
        recommendedMissions={recommendedMissions}
        hiddenProfitEstimate={hiddenProfitEstimate}
        primaryLeak={primaryLeak}
        submissionError={submissionError}
        onReset={startNewAudit}
        onHome={() => navigate('/')}
      />
    );
  }

  if (view === 'quiz') {
    return (
      <QuizView
        currentStep={currentStep}
        leadCapture={leadCapture}
        answers={answers}
        isLoading={isLoading}
        onInputChange={handleInputChange}
        onLeadCaptureChange={handleLeadCaptureChange}
        onCheckboxChange={handleCheckboxChange}
        onNext={handleNext}
        onBack={handleBack}
      />
    );
  }

  return <LandingView onStart={startQuiz} openFaq={openFaq} setOpenFaq={setOpenFaq} />;
}

// ─────────────────────────────────────────────────────────────────────────────
// Results View
// ─────────────────────────────────────────────────────────────────────────────

interface ResultsViewProps {
  leadCapture: LeadCapture;
  scores: ScoreResult | null;
  recommendedMissions: RecommendedMission[];
  hiddenProfitEstimate: HiddenProfitEstimate | null;
  primaryLeak: PrimaryLeak | null;
  submissionError: string | null;
  onReset: () => void;
  onHome: () => void;
}

function ResultsView({
  leadCapture, scores, recommendedMissions, hiddenProfitEstimate, primaryLeak, submissionError, onReset, onHome,
}: ResultsViewProps): React.ReactElement {
  const debriefHref = buildDebriefUrl({ leadCapture, primaryLeak, hiddenProfitEstimate });

  return (
    <div className="min-h-[80vh] bg-[#03070a] text-[#ebf4f8]">
      {/* Results summary banner */}
      <section className="mx-auto max-w-5xl px-4 pb-8 pt-12 sm:px-6 lg:px-8">
        {submissionError && (
          <div className="mb-6 rounded-lg border border-amber-500/40 bg-amber-500/10 p-4 text-sm text-amber-100" role="status">
            {submissionError}
          </div>
        )}
        <div className="mb-8 rounded-2xl border border-[#0f4f6b] bg-[#032636] p-6">
          <div className="mb-3 inline-flex rounded-full bg-[#022e41] px-3 py-1 text-xs font-semibold uppercase tracking-wide text-[#69d4ff]">
            Free during early access
          </div>
          <h1 className="mb-2 text-3xl font-bold text-white">Your Hidden Profit + Exit Audit Results</h1>
          <p className="text-lg text-[#a5c2cf]">
            {leadCapture.firstName ? `${leadCapture.firstName}, ` : ''}based on your answers, there is likely
            <span className="font-semibold text-[#69d4ff]"> {formatCurrency(hiddenProfitEstimate?.annualLow ?? 0)}–{formatCurrency(hiddenProfitEstimate?.annualHigh ?? 0)} </span>
            in annual profit recovery opportunity sitting inside the business today.
          </p>
          <p className="mt-2 text-sm text-[#7a9caa]">{hiddenProfitEstimate?.confidenceLabel}</p>
        </div>

        {/* Primary leak + Recommended first mission */}
        <div className="mb-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="rounded-2xl border border-[#193341] bg-[#050f15] p-6 shadow-sm lg:col-span-2">
            <div className="text-sm font-semibold uppercase tracking-wide text-[#5c8896]">Primary leak</div>
            <h2 className="mt-2 text-2xl font-bold text-white">{primaryLeak?.title}</h2>
            <p className="mt-2 text-[#a5c2cf]">{primaryLeak?.detail}</p>
            <div className="mt-4 text-3xl font-bold text-[#69d4ff]">
              {formatCurrency(primaryLeak?.annualLow ?? 0)}–{formatCurrency(primaryLeak?.annualHigh ?? 0)}
            </div>
            <p className="mt-1 text-sm text-[#5c8896]">Estimated annual impact if left unaddressed.</p>
          </div>

          <div className="rounded-2xl border border-[#0f4f6b] bg-[#032636] p-6 shadow-sm">
            <div className="text-sm font-semibold uppercase tracking-wide text-[#69d4ff]">Recommended first mission</div>
            <h2 className="mt-2 text-xl font-bold text-white">{recommendedMissions[0]?.label}</h2>
            <p className="mt-2 text-sm text-[#a5c2cf]">{recommendedMissions[0]?.why}</p>
            <a
              href={debriefHref}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex w-full items-center justify-center rounded-lg bg-[#69d4ff] px-4 py-3 text-sm font-semibold text-[#03131b] transition hover:bg-[#bfe8ff]"
            >
              Book Your Free 15-Min Audit Debrief
            </a>
            <p className="mt-2 text-xs text-[#79cdee]">We&apos;ll walk through the numbers and map the first sprint.</p>
          </div>
        </div>

        {/* Profit breakdown */}
        <div className="mb-8 rounded-2xl border border-[#193341] bg-[#050f15] p-6 shadow-sm">
          <h2 className="mb-4 text-2xl font-bold text-white">Where the profit is hiding</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {(hiddenProfitEstimate?.breakdown || []).map((item) => (
              <div key={item.id} className="rounded-xl border border-[#16303b] bg-[#040b10] p-4">
                <div className="text-sm font-semibold uppercase tracking-wide text-[#5c8896]">{item.title}</div>
                <div className="mt-2 text-2xl font-bold text-white">
                  {formatCurrency(item.amountLow)}–{formatCurrency(item.amountHigh)}
                </div>
                <p className="mt-2 text-sm text-[#7a9caa]">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Score cards */}
        <div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          <ScoreCard title="AI Readiness Score" score={scores?.aiReadiness ?? 0} status={getScoreStatus(scores?.aiReadiness ?? 0)} />
          <ScoreCard title="Exit Readiness Score" score={scores?.exitReadiness ?? 0} status={getExitScoreStatus(scores?.exitReadiness ?? 0)} />
        </div>

        {/* Recommended missions */}
        <div className="mb-8">
          <h2 className="mb-4 text-2xl font-bold text-white">Top Recommended Missions</h2>
          <div className="space-y-4">
            {recommendedMissions.map((mission, index) => (
              <MissionCard key={mission.id} mission={mission} rank={index + 1} />
            ))}
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex flex-wrap gap-4">
          <button
            onClick={onReset}
            className="inline-flex items-center justify-center rounded-md border border-[#21424f] px-4 py-2 text-sm font-medium text-[#9fc5d6] transition hover:border-[#69d4ff] hover:text-white"
          >
            Run New Audit
          </button>
          <a
            href={debriefHref}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center rounded-md bg-[#69d4ff] px-4 py-2 text-sm font-medium text-[#03131b] transition hover:bg-[#bfe8ff]"
          >
            Book Your Free 15-Min Audit Debrief
          </a>
          <button
            onClick={onHome}
            className="inline-flex items-center justify-center rounded-md border border-[#21424f] px-4 py-2 text-sm font-medium text-[#9fc5d6] transition hover:border-[#69d4ff] hover:text-white"
          >
            Back to Homepage
          </button>
        </div>
      </section>
    </div>
  );
}

function ScoreCard({ title, score, status }: { title: string; score: number; status: ScoreStatus }): React.ReactElement {
  const colorClasses: Record<string, string> = {
    green: 'bg-[#0a2a1a] text-[#4ade80] border-[#14471f]',
    yellow: 'bg-[#2a2510] text-[#fbbf24] border-[#4a3f12]',
    red: 'bg-[#2a1010] text-[#f87171] border-[#4a1818]',
  };
  return (
    <div className="rounded-2xl border border-[#193341] bg-[#050f15] p-6 shadow-sm">
      <h3 className="mb-4 text-lg font-semibold text-white">{title}</h3>
      <div className="mb-4 flex items-end gap-4">
        <div className="text-5xl font-bold text-white">{score}</div>
        <div className="pb-1 text-2xl text-[#5c8896]">/100</div>
      </div>
      <div className={`inline-block rounded-lg border px-4 py-2 ${colorClasses[status.color]}`}>
        {status.label}
      </div>
    </div>
  );
}

function MissionCard({ mission, rank }: { mission: RecommendedMission; rank: number }): React.ReactElement {
  return (
    <div className="rounded-2xl border border-[#193341] bg-[#050f15] p-6 shadow-sm">
      <div className="flex items-start gap-4">
        <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-[#69d4ff] font-bold text-[#03131b]">
          {rank}
        </div>
        <div className="flex-1">
          <div className="mb-2 flex items-start justify-between">
            <h3 className="text-xl font-bold text-white">{mission.label}</h3>
            <div className="text-right">
              <div className="text-2xl font-bold text-[#69d4ff]">{mission.score}</div>
              <div className="text-xs text-[#5c8896]">Mission Score</div>
            </div>
          </div>
          <p className="mb-3 text-[#a5c2cf]">{mission.description}</p>
          <div className="rounded-lg border border-[#0f4f6b] bg-[#032636] p-4">
            <p className="text-sm font-medium text-[#d2ecf6]">
              <span className="font-bold">Why this mission:</span> {mission.why}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Quiz View
// ─────────────────────────────────────────────────────────────────────────────

interface QuizViewProps {
  currentStep: number;
  leadCapture: LeadCapture;
  answers: AuditAnswers;
  isLoading: boolean;
  onInputChange: (field: string, value: string) => void;
  onLeadCaptureChange: (field: string, value: string) => void;
  onCheckboxChange: (field: string, value: string, checked: boolean) => void;
  onNext: () => void;
  onBack: () => void;
}

function QuizView({
  currentStep, leadCapture, answers, isLoading,
  onInputChange, onLeadCaptureChange, onCheckboxChange, onNext, onBack,
}: QuizViewProps): React.ReactElement {
  return (
    <div className="min-h-[80vh] bg-[#03070a] text-[#ebf4f8]">
      <div className="mx-auto max-w-3xl px-4 pb-16 pt-12 sm:px-6 lg:px-8">
        {/* Early access notice */}
        <div className="mb-6 rounded-2xl border border-[#0f4f6b] bg-[#032636] p-4 text-sm text-[#79cdee]">
          Free during early access while we finalize benchmark models for service businesses.
        </div>

        {/* Title */}
        <div className="mb-8">
          <h1 className="mb-2 text-3xl font-bold text-white">Hidden Profit + Exit Audit</h1>
          <p className="text-lg text-[#7a9caa]">
            Answer a few questions and we&apos;ll show you where the leaks are, how ready you are to step back, and which missions to turn on first.
          </p>
        </div>

        {/* Progress stepper */}
        {currentStep > 0 && <ProgressStepper currentStep={currentStep} totalSteps={5} />}

        {/* Card */}
        <div className="mb-6 rounded-lg border border-[#193341] bg-[#050f15] p-8">
          {currentStep === 0 && <LeadCaptureStep leadCapture={leadCapture} onChange={onLeadCaptureChange} />}
          {currentStep === 1 && <Step1BusinessSnapshot answers={answers} onChange={onInputChange} />}
          {currentStep === 2 && <Step2LeadsAndCalls answers={answers} onChange={onInputChange} />}
          {currentStep === 3 && <Step3FollowUp answers={answers} onChange={onInputChange} />}
          {currentStep === 4 && <Step4Systems answers={answers} onChange={onInputChange} onCheckboxChange={onCheckboxChange} />}
          {currentStep === 5 && <Step5Exit answers={answers} onChange={onInputChange} />}
        </div>

        {/* Nav buttons */}
        <div className="flex justify-between">
          <button
            onClick={onBack}
            disabled={currentStep === 0}
            className="inline-flex items-center justify-center rounded-md border border-[#21424f] px-4 py-2 text-sm font-medium text-[#9fc5d6] transition hover:border-[#69d4ff] hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
          >
            Back
          </button>
          <button
            onClick={onNext}
            disabled={isLoading}
            className="inline-flex items-center justify-center rounded-md bg-[#69d4ff] px-6 py-2 text-sm font-semibold text-[#03131b] transition hover:bg-[#bfe8ff] disabled:opacity-60"
          >
            {currentStep === 0 ? 'Start My Check Up' : currentStep === 5 ? 'See Results' : 'Next'}
          </button>
        </div>
      </div>
    </div>
  );
}

function ProgressStepper({ currentStep, totalSteps }: { currentStep: number; totalSteps: number }): React.ReactElement {
  const steps = ['Business', 'customers & Calls', 'Follow-Up', 'Systems', 'Exit'];
  void totalSteps;
  return (
    <div className="mb-8">
      <div className="flex items-center justify-between">
        {steps.map((step, index) => {
          const stepNumber = index + 1;
          const isActive = stepNumber === currentStep;
          const isCompleted = stepNumber < currentStep;
          return (
            <React.Fragment key={stepNumber}>
              <div className="flex flex-col items-center">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-full font-semibold ${
                    isActive
                      ? 'bg-[#69d4ff] text-[#03131b]'
                      : isCompleted
                        ? 'bg-[#0a7d3e] text-white'
                        : 'bg-[#0d1e26] text-[#5c8896]'
                  }`}
                >
                  {isCompleted ? '✓' : stepNumber}
                </div>
                <span className="mt-2 max-w-[80px] text-center text-xs text-[#7a9caa]">{step}</span>
              </div>
              {index < steps.length - 1 && (
                <div className={`mx-2 h-1 flex-1 ${isCompleted ? 'bg-[#0a7d3e]' : 'bg-[#0d1e26]'}`} />
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}

// ── Input primitives ──────────────────────────────────────────────────────────

const LABEL_CLASS = 'mb-2 block text-sm font-medium text-[#a5c2cf]';
const INPUT_CLASS = 'w-full rounded-md border border-[#21424f] bg-[#040b10] px-3 py-2 text-white placeholder-[#4a6776] outline-none transition focus:border-[#69d4ff]';
const SELECT_CLASS = INPUT_CLASS;
const RADIO_LABEL = 'flex items-center text-[#cad8df]';
const RADIO_INPUT = 'mr-2 accent-[#69d4ff]';
const CHECKBOX_INPUT = RADIO_INPUT;

function SelectInput(props: {
  value: string;
  options: string[];
  placeholder: string;
  onChange: (v: string) => void;
}): React.ReactElement {
  const { value, options, placeholder, onChange } = props;
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className={SELECT_CLASS}
    >
      <option value="" disabled>{placeholder}</option>
      {options.map((opt) => (
        <option key={opt} value={opt} className="bg-[#040b10] text-white">{opt}</option>
      ))}
    </select>
  );
}

// ── Step 0: customer Capture ──────────────────────────────────────────────────────

function LeadCaptureStep({
  leadCapture, onChange,
}: { leadCapture: LeadCapture; onChange: (field: string, value: string) => void }): React.ReactElement {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="mb-2 text-2xl font-bold text-white">Get Your Free Check-Up</h2>
        <p className="text-[#7a9caa]">
          Tell us where to send the results summary and we&apos;ll personalize the debrief link for your business.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <label className={LABEL_CLASS}>First Name</label>
          <input className={INPUT_CLASS} value={leadCapture.firstName} onChange={(e) => onChange('firstName', e.target.value)} placeholder="Your First Name" />
        </div>
        <div>
          <label className={LABEL_CLASS}>Company Name</label>
          <input className={INPUT_CLASS} value={leadCapture.companyName} onChange={(e) => onChange('companyName', e.target.value)} placeholder="Your Company Name" />
        </div>
        <div>
          <label className={LABEL_CLASS}>Work Email</label>
          <input type="email" className={INPUT_CLASS} value={leadCapture.email} onChange={(e) => onChange('email', e.target.value)} placeholder="you@company.com" />
        </div>
        <div>
          <label className={LABEL_CLASS}>Phone (optional)</label>
          <input className={INPUT_CLASS} value={leadCapture.phone} onChange={(e) => onChange('phone', e.target.value)} placeholder="(312) 555-1212" />
        </div>
      </div>

      <div>
        <label className={LABEL_CLASS}>Website (optional)</label>
        <input className={INPUT_CLASS} value={leadCapture.website} onChange={(e) => onChange('website', e.target.value)} placeholder="yourcompany.com" />
      </div>

      <div className="rounded-xl border border-[#21424f] bg-[#040b10] p-4">
        <div className="text-sm font-semibold text-[#a5c2cf]">CAN-SPAM notice</div>
        <p className="mt-2 text-sm leading-relaxed text-[#7a9caa]">
          By continuing, you agree to receive your audit results and related follow-up from Legacy Architect OS.
          We honor opt-out requests promptly and use your information only to deliver the check-up, schedule your review,
          and communicate about services relevant to your audit.
        </p>
      </div>
    </div>
  );
}

// ── Step 1 ──────────────────────────────────────────────────────────────────

function Step1BusinessSnapshot({
  answers, onChange,
}: { answers: AuditAnswers; onChange: (field: string, value: string) => void }): React.ReactElement {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="mb-2 text-2xl font-bold text-white">Business Snapshot</h2>
        <p className="text-[#7a9caa]">This helps us compare you to peers and scale our recommendations.</p>
      </div>
      <div>
        <label className={LABEL_CLASS}>Industry</label>
        <SelectInput value={answers.industry} options={INDUSTRIES} placeholder="Select industry" onChange={(v) => onChange('industry', v)} />
      </div>
      <div>
        <label className={LABEL_CLASS}>Annual Revenue Range</label>
        <SelectInput value={answers.revenueRange} options={REVENUE_RANGES} placeholder="Select revenue range" onChange={(v) => onChange('revenueRange', v)} />
      </div>
      <div>
        <label className={LABEL_CLASS}>Number of Field Techs or Crews</label>
        <input type="number" min="0" className={INPUT_CLASS} value={answers.fieldTechsCount} onChange={(e) => onChange('fieldTechsCount', e.target.value)} placeholder="Enter number" />
      </div>
      <div>
        <label className={LABEL_CLASS}>Years in Business</label>
        <SelectInput value={answers.yearsInBusiness} options={YEARS_OPTIONS} placeholder="Select years" onChange={(v) => onChange('yearsInBusiness', v)} />
      </div>
    </div>
  );
}

// ── Step 2 ──────────────────────────────────────────────────────────────────

function Step2LeadsAndCalls({
  answers, onChange,
}: { answers: AuditAnswers; onChange: (field: string, value: string) => void }): React.ReactElement {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="mb-2 text-2xl font-bold text-white">customers &amp; Calls</h2>
        <p className="text-[#7a9caa]">How much money comes in the front door, and how many calls slip through the cracks?</p>
      </div>
      <div>
        <label className={LABEL_CLASS}>Average New customers Per Month</label>
        <input type="number" min="0" className={INPUT_CLASS} value={answers.avgLeadsPerMonth} onChange={(e) => onChange('avgLeadsPerMonth', e.target.value)} placeholder="Rough estimate is fine" />
      </div>
      <div>
        <label className={LABEL_CLASS}>Who Usually Answers Your Phones?</label>
        <div className="space-y-2">
          {['Owner / family member', 'Office staff / dispatcher', 'Call center / answering service', 'AI / virtual receptionist'].map((option) => (
            <label key={option} className={RADIO_LABEL}>
              <input type="radio" name="phoneAnswering" value={option} checked={answers.phoneAnswering === option} onChange={(e) => onChange('phoneAnswering', e.target.value)} className={RADIO_INPUT} />
              <span>{option}</span>
            </label>
          ))}
        </div>
      </div>
      <div>
        <label className={LABEL_CLASS}>Roughly What % of Calls Go Unanswered or to Voicemail During Business Hours?</label>
        <SelectInput value={answers.missedCallsPercent} options={MISSED_CALLS_OPTIONS} placeholder="Select percentage" onChange={(v) => onChange('missedCallsPercent', v)} />
      </div>
      <div>
        <label className={LABEL_CLASS}>Do You Track Where Your customers Come From (Google, Ads, Referrals, etc.) in One Place?</label>
        <div className="space-y-2">
          {['Yes', 'Sort of', 'No'].map((option) => (
            <label key={option} className={RADIO_LABEL}>
              <input type="radio" name="leadTracking" value={option} checked={answers.leadTracking === option} onChange={(e) => onChange('leadTracking', e.target.value)} className={RADIO_INPUT} />
              <span>{option}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Step 3 ──────────────────────────────────────────────────────────────────

function Step3FollowUp({
  answers, onChange,
}: { answers: AuditAnswers; onChange: (field: string, value: string) => void }): React.ReactElement {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="mb-2 text-2xl font-bold text-white">Follow-Up &amp; Reactivation</h2>
        <p className="text-[#7a9caa]">We want to know if you&apos;re squeezing the juice from customers and past customers.</p>
      </div>
      <div>
        <label className={LABEL_CLASS}>When You Send an Estimate, Do You Have a Structured Follow-Up Process?</label>
        <div className="space-y-2">
          {['Yes, every quote gets multiple follow-ups', 'Sometimes, but not consistent', 'No real process'].map((option) => (
            <label key={option} className={RADIO_LABEL}>
              <input type="radio" name="estimateFollowUp" value={option} checked={answers.estimateFollowUp === option} onChange={(e) => onChange('estimateFollowUp', e.target.value)} className={RADIO_INPUT} />
              <span>{option}</span>
            </label>
          ))}
        </div>
      </div>
      <div>
        <label className={LABEL_CLASS}>Do You Currently Do Any Outreach to Past Customers (Database Reactivation)?</label>
        <div className="space-y-2">
          {['Yes, multiple times a year', 'Yes, once a year or less', 'Not really'].map((option) => (
            <label key={option} className={RADIO_LABEL}>
              <input type="radio" name="pastCustomerOutreach" value={option} checked={answers.pastCustomerOutreach === option} onChange={(e) => onChange('pastCustomerOutreach', e.target.value)} className={RADIO_INPUT} />
              <span>{option}</span>
            </label>
          ))}
        </div>
      </div>
      <div>
        <label className={LABEL_CLASS}>Roughly How Many Past Customers Do You Have on File?</label>
        <SelectInput value={answers.pastCustomerCount} options={PAST_CUSTOMER_COUNTS} placeholder="Select count" onChange={(v) => onChange('pastCustomerCount', v)} />
      </div>
    </div>
  );
}

// ── Step 4 ──────────────────────────────────────────────────────────────────

function Step4Systems({
  answers, onChange, onCheckboxChange,
}: {
  answers: AuditAnswers;
  onChange: (field: string, value: string) => void;
  onCheckboxChange: (field: string, value: string, checked: boolean) => void;
}): React.ReactElement {
  const tools = ['Google Sheets / paper', 'Jobber', 'ServiceTitan', 'Housecall Pro', 'Other CRM', 'Not sure'];
  return (
    <div className="space-y-6">
      <div>
        <h2 className="mb-2 text-2xl font-bold text-white">Systems &amp; Data</h2>
        <p className="text-[#7a9caa]">This tells us how much cleanup is needed before a buyer or partner will take you seriously.</p>
      </div>
      <div>
        <label className={LABEL_CLASS}>Which Tools Do You Use to Manage Jobs and Customers?</label>
        <div className="space-y-2">
          {tools.map((tool) => (
            <label key={tool} className={RADIO_LABEL}>
              <input type="checkbox" checked={answers.toolsUsed.includes(tool)} onChange={(e) => onCheckboxChange('toolsUsed', tool, e.target.checked)} className={CHECKBOX_INPUT} />
              <span>{tool}</span>
            </label>
          ))}
        </div>
      </div>
      <div>
        <label className={LABEL_CLASS}>Can You See Your Key Numbers (Revenue, Average Ticket, Close Rate) in One Dashboard Today?</label>
        <div className="space-y-2">
          {['Yes', 'Kind of', 'No'].map((option) => (
            <label key={option} className={RADIO_LABEL}>
              <input type="radio" name="dashboardAccess" value={option} checked={answers.dashboardAccess === option} onChange={(e) => onChange('dashboardAccess', e.target.value)} className={RADIO_INPUT} />
              <span>{option}</span>
            </label>
          ))}
        </div>
      </div>
      <div>
        <label className={LABEL_CLASS}>How Organized Are Your Key Documents (Contracts, Insurance, Licenses, SOPs, etc.)?</label>
        <SelectInput
          value={answers.documentOrganization}
          options={['Everything is easy to find', "We can find most things, but it's scattered", "It's a mess"]}
          placeholder="Select option"
          onChange={(v) => onChange('documentOrganization', v)}
        />
      </div>
    </div>
  );
}

// ── Step 5 ──────────────────────────────────────────────────────────────────

function Step5Exit({
  answers, onChange,
}: { answers: AuditAnswers; onChange: (field: string, value: string) => void }): React.ReactElement {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="mb-2 text-2xl font-bold text-white">Exit &amp; Timeline</h2>
        <p className="text-[#7a9caa]">This helps us prioritize missions that match your timeline and goals.</p>
      </div>
      <div>
        <label className={LABEL_CLASS}>When Would You Ideally Like to Step Back or Sell the Business?</label>
        <SelectInput value={answers.exitTimeline} options={EXIT_TIMELINE_OPTIONS} placeholder="Select timeline" onChange={(v) => onChange('exitTimeline', v)} />
      </div>
      <div>
        <label className={LABEL_CLASS}>How Clear Are You on What Your Business Is Worth Today?</label>
        <div className="space-y-2">
          {['Very clear', 'Rough idea', 'No idea'].map((option) => (
            <label key={option} className={RADIO_LABEL}>
              <input type="radio" name="businessValueClarity" value={option} checked={answers.businessValueClarity === option} onChange={(e) => onChange('businessValueClarity', e.target.value)} className={RADIO_INPUT} />
              <span>{option}</span>
            </label>
          ))}
        </div>
      </div>
      <div>
        <label className={LABEL_CLASS}>What&apos;s Most Important to You Right Now?</label>
        <div className="space-y-2">
          {['Increase profit in the next 6–12 months', 'Reduce chaos and get my time back', 'Get the business ready to sell', 'Prepare my family / team to take over'].map((option) => (
            <label key={option} className={RADIO_LABEL}>
              <input type="radio" name="mostImportant" value={option} checked={answers.mostImportant === option} onChange={(e) => onChange('mostImportant', e.target.value)} className={RADIO_INPUT} />
              <span>{option}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Landing View
// ─────────────────────────────────────────────────────────────────────────────

function LandingView({
  onStart, openFaq, setOpenFaq,
}: {
  onStart: () => void;
  openFaq: number;
  setOpenFaq: (n: number) => void;
}): React.ReactElement {
  return (
    <div className="bg-[#03070a] text-[#ebf4f8]">
      {/* 1. Hero */}
      <section className="mx-auto max-w-4xl px-6 pb-16 pt-20 text-center md:pb-24 md:pt-28">
        <div className="mx-auto mb-6 inline-flex rounded-full border border-[#0f4f6b] bg-[#022e41] px-4 py-1 text-xs font-semibold uppercase tracking-widest text-[#69d4ff]">
          Built for Main Street Owners
        </div>
        <h1 className="mx-auto max-w-3xl text-4xl leading-tight text-white md:text-6xl" style={SERIF_STYLE}>
          Exit Readiness for Business Owners Who Want Options
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-sm leading-relaxed text-[#a5c2cf] md:text-base">
          Legacy Architect OS helps you identify hidden profit leaks, reduce owner dependence, and build buyer-ready
          infrastructure without adding chaos. Start with one check-up, then launch one mission at a time.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <button
            onClick={onStart}
            className="rounded-full bg-white px-7 py-3 text-sm font-semibold text-[#03131b] transition hover:bg-[#bfe8ff]"
          >
            Start Hidden Profit + Exit Readiness Check-Up
          </button>
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-[#21424f] px-7 py-3 text-sm font-medium text-[#9fc5d6] transition hover:border-[#69d4ff] hover:text-white"
          >
            Book a Call
          </a>
        </div>
      </section>

      {/* 2. Mission cards */}
      <section className="border-y border-[#0e1f28] bg-[#040b10]">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 md:grid-cols-2 md:py-20">
          <div>
            <h2 className="text-3xl text-white md:text-4xl" style={SERIF_STYLE}>
              Hidden Profits and Owner Dependence
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#a3bfcc] md:text-base">
              Most service businesses are profitable, but fragile. Revenue depends on the owner, follow-up is
              inconsistent, and documentation is scattered. This platform turns those weak points into structured
              systems you can measure.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {MISSION_CARDS.map((card) => (
              <article key={card.title} className="border border-[#193341] bg-[#050f15] p-4">
                <h3 className="text-sm font-semibold text-white">{card.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-[#93b4c2]">{card.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. How it works */}
      <section className="mx-auto max-w-4xl px-6 py-16 md:py-20">
        <h2 className="text-center text-3xl text-white md:text-4xl" style={SERIF_STYLE}>
          Start with the Hidden Profits + Exit Readiness Check-Up
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-sm text-[#9dbecd] md:text-base">
          In 15-20 minutes you get a baseline score, top priorities, and mission recommendations.
        </p>
        <div className="mx-auto mt-8 max-w-2xl border border-[#0b4d66] bg-[#032636] p-6">
          <h3 className="text-sm font-semibold uppercase tracking-widest text-[#79dcff]">You Receive</h3>
          <ul className="mt-4 space-y-3 text-sm text-[#d2ecf6]">
            {SCORE_BULLETS.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="mt-1 text-[#51d4ff]">●</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-8 text-center">
          <button
            onClick={onStart}
            className="rounded-full bg-white px-7 py-3 text-sm font-semibold text-[#03131b] transition hover:bg-[#bfe8ff]"
          >
            Start My Check-Up Now
          </button>
        </div>
      </section>

      <section className="border-y border-[#0e1f28] bg-[#050d12]">
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
          <h2 className="text-center text-3xl text-white md:text-4xl" style={SERIF_STYLE}>
            How It Works
          </h2>
          <div className="mx-auto mt-10 grid max-w-4xl gap-4">
            {[
              ['1', 'Run the Check-Up', 'Complete the Hidden Profit + Exit Audit to find your biggest gaps.'],
              ['2', 'Activate One Mission', 'Launch Cash-Boost, AI Reception, Reviews, or Data Room based on priority.'],
              ['3', 'Track Progress', 'Measure booked jobs, response rates, and readiness score improvements over time.'],
            ].map(([step, title, body]) => (
              <div key={step} className="flex gap-4 border border-[#1a3442] bg-[#07131a] p-5">
                <div className="h-8 w-8 rounded-full bg-[#0f5675] text-center text-sm font-bold leading-8 text-[#8be2ff]">
                  {step}
                </div>
                <div>
                  <h3 className="text-lg text-white">{title}</h3>
                  <p className="mt-1 text-sm text-[#9ab8c6]">{body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. FAQ */}
      <section className="mx-auto max-w-4xl px-6 py-16 md:py-20">
        <h2 className="text-center text-3xl text-white md:text-4xl" style={SERIF_STYLE}>
          Frequently Asked Questions
        </h2>
        <div className="mt-8 divide-y divide-[#1b3642] border border-[#17313d] bg-[#050d12]">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={item.q}>
                <button
                  onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  className="flex w-full items-center justify-between px-5 py-4 text-left text-sm font-medium text-white"
                >
                  <span>{item.q}</span>
                  <span className="ml-4 text-[#7edaff]">{isOpen ? '−' : '+'}</span>
                </button>
                {isOpen && <p className="px-5 pb-5 text-sm leading-relaxed text-[#9dbbc8]">{item.a}</p>}
              </div>
            );
          })}
        </div>
      </section>

      {/* 7. Final CTA */}
      <section className="bg-gradient-to-r from-[#022736] via-[#05384b] to-[#012733]">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 px-6 py-12 text-center md:flex-row md:text-left">
          <div>
            <h2 className="text-3xl text-white md:text-4xl" style={SERIF_STYLE}>
              Stop Guessing. Start Building a Business That Can Exit Clean.
            </h2>
          </div>
          <button
            onClick={onStart}
            className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#03131b] transition hover:bg-[#bfe8ff]"
          >
            Run Check-Up
          </button>
        </div>
      </section>
    </div>
  );
}