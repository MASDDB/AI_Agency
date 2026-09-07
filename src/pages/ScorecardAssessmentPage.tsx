import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { ProgressBar } from '../components/scorecard/ProgressBar';
import { ScorecardShell } from '../components/scorecard/ScorecardShell';
import { trackEvent } from '../lib/analytics';
import {
  SCORECARD_QUESTIONS,
  calculateScorecardResults,
  defaultBookingUrl,
  scorecardDraftStorageKey,
  scorecardResultsStorageKey,
  type ScorecardLead,
  type ScorecardQuestion,
} from '../lib/scorecard';
import { scorecardBookPath, scorecardResultsPath } from '../lib/site';

const answerSteps = SCORECARD_QUESTIONS.length;
const totalSteps = answerSteps + 1;

type DraftState = Partial<ScorecardLead>;

const submitLead = async (draft: ScorecardLead) => {
  const response = await fetch('/api/scorecard/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(draft),
  });

  if (!response.ok) {
    const payload = await response.json().catch(() => ({}));
    throw new Error(payload.error || 'Unable to submit scorecard right now.');
  }

  return response.json();
};

const emptyLead: DraftState = { consent: false, smsConsent: false };

export default function ScorecardAssessmentPage() {
  const navigate = useNavigate();
  const [stepIndex, setStepIndex] = useState(0);
  const [draft, setDraft] = useState<DraftState>(() => {
    if (typeof window === 'undefined') return emptyLead;

    const stored = window.localStorage.getItem(scorecardDraftStorageKey);
    if (!stored) return emptyLead;

    try {
      return { ...emptyLead, ...JSON.parse(stored) };
    } catch {
      return emptyLead;
    }
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    trackEvent('scorecard_started');
  }, []);

  const isContactStep = stepIndex === answerSteps;
  const currentQuestion = SCORECARD_QUESTIONS[stepIndex] as ScorecardQuestion | undefined;

  const progressCurrent = isContactStep ? totalSteps : stepIndex + 1;

  const currentValue = currentQuestion ? (draft[currentQuestion.key] as string | undefined) : undefined;

  const canContinue = useMemo(() => {
    if (isContactStep) {
      return Boolean(
        draft.firstName?.trim() &&
          draft.lastName?.trim() &&
          draft.businessName?.trim() &&
          draft.email?.trim() &&
          draft.phone?.trim() &&
          draft.consent,
      );
    }

    return Boolean(currentValue);
  }, [currentValue, draft, isContactStep]);

  const persistDraft = (nextDraft: DraftState) => {
    setDraft(nextDraft);
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(scorecardDraftStorageKey, JSON.stringify(nextDraft));
    }
  };

  const setAnswer = (key: keyof DraftState, value: string | boolean) => {
    const nextDraft = { ...draft, [key]: value };
    persistDraft(nextDraft);

    if (typeof value === 'string' && SCORECARD_QUESTIONS.some((question) => question.key === key)) {
      trackEvent('scorecard_question_answered', { question: key, value });
    }
  };

  const handleNext = () => {
    if (!canContinue) return;
    setStepIndex((current) => Math.min(current + 1, totalSteps - 1));
  };

  const handleBack = () => {
    setError(null);
    setStepIndex((current) => Math.max(current - 1, 0));
  };

  const handleSubmit = async () => {
    if (!canContinue) return;
    setSubmitting(true);
    setError(null);

    const payload = draft as ScorecardLead;

    try {
      let responsePayload: Record<string, unknown>;

      try {
        responsePayload = await submitLead(payload);
      } catch (submissionError) {
        const fallbackResults = calculateScorecardResults(payload);
        responsePayload = {
          lead: payload,
          results: fallbackResults,
          bookingUrl: defaultBookingUrl,
          localFallback: true,
          message:
            submissionError instanceof Error ? submissionError.message : 'Local score generated because the API endpoint was unavailable.',
        };
      }

      if (typeof window !== 'undefined') {
        window.sessionStorage.setItem(scorecardResultsStorageKey, JSON.stringify(responsePayload));
      }

      trackEvent('scorecard_contact_submitted', {
        overallScore: (responsePayload.results as { overallScore?: number } | undefined)?.overallScore,
        localFallback: responsePayload.localFallback === true,
      });

      navigate(scorecardResultsPath);
    } catch (submissionError) {
      setError(submissionError instanceof Error ? submissionError.message : 'Unable to submit your scorecard right now.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <ScorecardShell
      eyebrow="Legacy Readiness Scorecard"
      title={isContactStep ? 'Where should we send your score and roadmap?' : currentQuestion?.title || 'Assessment'}
      subtitle={
        isContactStep
          ? 'Submit your details to unlock your full score, category breakdown, and recommended next step.'
          : 'Answer a few fast questions to reveal where hidden profit, owner dependence, and buyer-readiness risk may be sitting.'
      }
    >
      <div className="rounded-[28px] border border-[#032636] bg-[#08131a] p-6 sm:p-8">
        <ProgressBar current={progressCurrent} total={totalSteps} />

        {!isContactStep && currentQuestion ? (
          <div>
            <div className="grid gap-3">
              {currentQuestion.options.map((option) => {
                const active = currentValue === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setAnswer(currentQuestion.key, option)}
                    className={`rounded-2xl border px-5 py-4 text-left text-sm leading-6 transition sm:text-base ${
                      active
                        ? 'border-[#69d4ff] bg-[#0a2230] text-white shadow-[0_0_0_1px_rgba(105,212,255,0.25)]'
                        : 'border-[#032636] bg-[#071119] text-[#d8eef7] hover:border-[#69d4ff] hover:text-white'
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="space-y-2 text-sm text-[#d8eef7]">
              <span>First name</span>
              <input value={draft.firstName || ''} onChange={(e) => setAnswer('firstName', e.target.value)} className="w-full rounded-2xl border border-[#032636] bg-[#071119] px-4 py-3 text-white outline-none transition focus:border-[#69d4ff]" />
            </label>
            <label className="space-y-2 text-sm text-[#d8eef7]">
              <span>Last name</span>
              <input value={draft.lastName || ''} onChange={(e) => setAnswer('lastName', e.target.value)} className="w-full rounded-2xl border border-[#032636] bg-[#071119] px-4 py-3 text-white outline-none transition focus:border-[#69d4ff]" />
            </label>
            <label className="space-y-2 text-sm text-[#d8eef7] sm:col-span-2">
              <span>Business name</span>
              <input value={draft.businessName || ''} onChange={(e) => setAnswer('businessName', e.target.value)} className="w-full rounded-2xl border border-[#032636] bg-[#071119] px-4 py-3 text-white outline-none transition focus:border-[#69d4ff]" />
            </label>
            <label className="space-y-2 text-sm text-[#d8eef7]">
              <span>Email</span>
              <input type="email" value={draft.email || ''} onChange={(e) => setAnswer('email', e.target.value)} className="w-full rounded-2xl border border-[#032636] bg-[#071119] px-4 py-3 text-white outline-none transition focus:border-[#69d4ff]" />
            </label>
            <label className="space-y-2 text-sm text-[#d8eef7]">
              <span>Phone number</span>
              <input value={draft.phone || ''} onChange={(e) => setAnswer('phone', e.target.value)} className="w-full rounded-2xl border border-[#032636] bg-[#071119] px-4 py-3 text-white outline-none transition focus:border-[#69d4ff]" />
            </label>
            <label className="sm:col-span-2 flex items-start gap-3 rounded-2xl border border-[#032636] bg-[#071119] p-4 text-sm leading-6 text-[#d8eef7]">
              <input type="checkbox" checked={Boolean(draft.consent)} onChange={(e) => setAnswer('consent', e.target.checked)} className="mt-1 h-4 w-4 rounded border-[#1e6f8a] bg-[#08131a] text-[#69d4ff]" />
              <span>I agree to receive my scorecard results and follow-up communication from Lillian Management. I understand this is not legal, tax, investment, or financial advice. <a href="/privacy" className="text-[#69d4ff] underline">Privacy Policy</a> and <a href="/terms" className="text-[#69d4ff] underline">Terms of Service</a> apply.</span>
            </label>
            <label className="sm:col-span-2 flex items-start gap-3 rounded-2xl border border-[#032636] bg-[#071119] p-4 text-sm leading-6 text-[#d8eef7]">
              <input type="checkbox" checked={Boolean(draft.smsConsent)} onChange={(e) => setAnswer('smsConsent', e.target.checked)} className="mt-1 h-4 w-4 rounded border-[#1e6f8a] bg-[#08131a] text-[#69d4ff]" />
              <span>By providing your phone number, you agree to receive SMS (e.g., Marketing, Customer Care) from Lillian Management LLC. Message frequency may vary. Standard Message and Data Rates may apply. Reply STOP to opt out. Reply HELP for help. <a href="/privacy" className="text-[#69d4ff] underline">Privacy Policy</a> and <a href="/terms" className="text-[#69d4ff] underline">Terms of Service</a>. SMS consent is optional and separate from the Terms of Service and Privacy Policy.</span>
            </label>
          </div>
        )}

        {error ? <div className="mt-4 rounded-2xl border border-red-900/60 bg-red-950/30 px-4 py-3 text-sm text-red-200">{error}</div> : null}

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="button"
            onClick={handleBack}
            disabled={stepIndex === 0 || submitting}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-[#1e6f8a] px-5 py-3 text-sm font-semibold text-white transition hover:border-[#69d4ff] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </button>

          <div className="flex flex-col items-end gap-2">
            {isContactStep ? (
              <button
                type="button"
                disabled={!canContinue || submitting}
                onClick={handleSubmit}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#69d4ff] to-[#032636] px-6 py-3 text-sm font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {submitting ? 'Generating your score…' : 'Unlock My Score'}
                <CheckCircle2 className="h-4 w-4" />
              </button>
            ) : (
              <button
                type="button"
                disabled={!canContinue}
                onClick={handleNext}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#69d4ff] to-[#032636] px-6 py-3 text-sm font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Continue
                <ArrowRight className="h-4 w-4" />
              </button>
            )}
            {!isContactStep ? <button type="button" onClick={() => navigate(scorecardBookPath)} className="text-sm text-[#a5c2cf] transition hover:text-[#69d4ff]">Prefer to talk now? Book a free review.</button> : null}
          </div>
        </div>
      </div>
    </ScorecardShell>
  );
}
