import { useState, useEffect, useCallback } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { trackFunnelStart, trackQuizStepCompleted, trackQuizCompleted, trackFunnelLeadCaptured } from '../lib/funnelAnalytics';
import { captureUtmParams, getUtmForAnalytics } from '../lib/utmUtils';
import { calculateAiReadinessScore, calculateExitReadinessScore, calculateHiddenProfitEstimate, getPrimaryLeak, getTopMissions } from '../lib/scoreUtils';
import { calculateDollarEstimates } from '../lib/scoreUtils';
import { calculateQualification } from '../lib/qualificationUtils';
import { ASSESSMENT_EXPERIMENT_ID } from '../lib/assessmentExperiment';
import { calculateFixedHiddenProfitRecoveryScore } from '../lib/adaptiveScoring';

// ─────────────────────────────────────────────────────────────────────────────
// Constants — same question set as the existing AuditCheckup
// ─────────────────────────────────────────────────────────────────────────────

const INDUSTRIES = ['HVAC', 'Plumbing', 'Electrical', 'Roofing', 'Landscaping', 'Other'];
const REVENUE_RANGES = ['< $500k', '$500k – $1M', '$1M – $3M', '$3M – $5M', '$5M+'];
const YEARS_OPTIONS = ['<3', '3–7', '7–15', '15+'];
const MISSED_CALLS_OPTIONS = ['< 10%', '10–25%', '25–40%', '40–60%', '60%+'];
const PAST_CUSTOMER_COUNTS = ['< 500', '500 – 2,000', '2,000 – 5,000', '5,000+'];
const EXIT_TIMELINE_OPTIONS = ['Within 1 year', '1–3 years', '3–5 years', '5+ years / not sure'];

const STORAGE_KEY = 'laos-hidden-profit-quiz';

// ─────────────────────────────────────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────────────────────────────────────

interface LeadCapture {
  firstName: string;
  companyName: string;
  email: string;
  phone: string;
  website: string;
}

interface QuizAnswers {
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

interface QuizPayload {
  lead: LeadCapture;
  answers: QuizAnswers;
  consent: CommunicationConsent;
}

interface CommunicationConsent {
  resultsEmail: boolean;
  sms: boolean;
  call: boolean;
}

const emptyLead: LeadCapture = { firstName: '', companyName: '', email: '', phone: '', website: '' };
const emptyConsent: CommunicationConsent = { resultsEmail: false, sms: false, call: false };
const emptyAnswers: QuizAnswers = {
  industry: '', revenueRange: '', fieldTechsCount: '', yearsInBusiness: '',
  avgLeadsPerMonth: '', phoneAnswering: '', missedCallsPercent: '', leadTracking: '',
  estimateFollowUp: '', pastCustomerOutreach: '', pastCustomerCount: '', toolsUsed: [],
  dashboardAccess: '', documentOrganization: '', exitTimeline: '', businessValueClarity: '',
  mostImportant: '',
};

// ─────────────────────────────────────────────────────────────────────────────
// Input primitives (matching the brand theme)
// ─────────────────────────────────────────────────────────────────────────────

const LABEL_CLASS = 'mb-2 block text-sm font-medium text-[#a5c2cf]';
const INPUT_CLASS = 'w-full rounded-md border border-[#21424f] bg-[#040b10] px-3 py-2 text-white placeholder-[#4a6776] outline-none transition focus:border-[#69d4ff] focus:ring-1 focus:ring-[#69d4ff]';
const RADIO_LABEL = 'flex items-center cursor-pointer text-[#cad8df] hover:text-white transition';
const RADIO_INPUT = 'mr-2 accent-[#69d4ff]';
const CHECKBOX_INPUT = RADIO_INPUT;

function SelectInput({ id, value, options, placeholder, onChange, labelId }: {
  id?: string;
  value: string;
  options: string[];
  placeholder: string;
  onChange: (v: string) => void;
  labelId?: string;
}) {
  return (
    <select
      id={id}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className={INPUT_CLASS}
      aria-labelledby={labelId}
    >
      <option value="" disabled>{placeholder}</option>
      {options.map((opt) => (
        <option key={opt} value={opt} className="bg-[#040b10] text-white">{opt}</option>
      ))}
    </select>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Main Quiz Component
// ─────────────────────────────────────────────────────────────────────────────

const TOTAL_STEPS = 6; // 0=lead, 1=business, 2=leads, 3=followup, 4=systems, 5=exit

export default function HiddenProfitQuiz() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [lead, setLead] = useState<LeadCapture>(emptyLead);
  const [answers, setAnswers] = useState<QuizAnswers>(emptyAnswers);
  const [consent, setConsent] = useState<CommunicationConsent>(emptyConsent);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [emailError, setEmailError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionError, setSubmissionError] = useState('');

  // Load draft from sessionStorage
  useEffect(() => {
    captureUtmParams();
    try {
      const stored = window.sessionStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored) as Partial<QuizPayload>;
        if (parsed.lead) setLead({ ...emptyLead, ...parsed.lead });
        if (parsed.answers) setAnswers({ ...emptyAnswers, ...parsed.answers });
        if (parsed.consent) setConsent({ ...emptyConsent, ...parsed.consent });
      }
    } catch {
      // ignore
    }
    trackFunnelStart('quiz_page_load');
  }, []);

  // Persist to sessionStorage on change
  useEffect(() => {
    try {
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify({ lead, answers, consent }));
    } catch {
      // ignore
    }
  }, [lead, answers, consent]);

  const handleLeadChange = useCallback((field: keyof LeadCapture, value: string) => {
    setLead((prev) => ({ ...prev, [field]: value }));
    if (field === 'email') setEmailError('');
  }, []);

  const handleConsentChange = useCallback((field: keyof CommunicationConsent, checked: boolean) => {
    setConsent((prev) => ({ ...prev, [field]: checked }));
    setErrors((prev) => ({ ...prev, [field]: '' }));
  }, []);

  const handleAnswerChange = useCallback((field: string, value: string) => {
    setAnswers((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: '' }));
  }, []);

  const handleCheckboxChange = useCallback((field: string, value: string, checked: boolean) => {
    setAnswers((prev) => {
      const current = Array.isArray(prev[field]) ? prev[field] as string[] : [];
      if (checked) return { ...prev, [field]: [...current, value] };
      return { ...prev, [field]: current.filter((v) => v !== value) };
    });
  }, []);

  const validateStep = (step: number): boolean => {
    const newErrors: Record<string, string> = {};

    switch (step) {
      case 0:
        if (!lead.firstName.trim()) newErrors.firstName = 'Please enter your first name';
        if (!lead.companyName.trim()) newErrors.companyName = 'Please enter your company name';
        if (!lead.email.trim()) {
          newErrors.email = 'Please enter your email';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email)) {
          newErrors.email = 'Please enter a valid email address';
        }
        if (!consent.resultsEmail) newErrors.resultsEmail = 'Please agree to receive your assessment results by email';
        break;
      case 1:
        if (!answers.industry) newErrors.industry = 'Please select your industry';
        if (!answers.revenueRange) newErrors.revenueRange = 'Please select your revenue range';
        if (!answers.fieldTechsCount) newErrors.fieldTechsCount = 'Please enter the number of field techs';
        if (!answers.yearsInBusiness) newErrors.yearsInBusiness = 'Please select years in business';
        break;
      case 2:
        if (!answers.avgLeadsPerMonth) newErrors.avgLeadsPerMonth = 'Please enter average customers per month';
        if (!answers.phoneAnswering) newErrors.phoneAnswering = 'Please select who answers your phones';
        if (!answers.missedCallsPercent) newErrors.missedCallsPercent = 'Please select missed call percentage';
        if (!answers.leadTracking) newErrors.leadTracking = 'Please select customer tracking status';
        break;
      case 3:
        if (!answers.estimateFollowUp) newErrors.estimateFollowUp = 'Please select your follow-up process';
        if (!answers.pastCustomerOutreach) newErrors.pastCustomerOutreach = 'Please select outreach frequency';
        if (!answers.pastCustomerCount) newErrors.pastCustomerCount = 'Please select customer count';
        break;
      case 4:
        if (answers.toolsUsed.length === 0) newErrors.toolsUsed = 'Please select at least one tool';
        if (!answers.dashboardAccess) newErrors.dashboardAccess = 'Please select dashboard access';
        if (!answers.documentOrganization) newErrors.documentOrganization = 'Please select document organization';
        break;
      case 5:
        if (!answers.exitTimeline) newErrors.exitTimeline = 'Please select your exit timeline';
        if (!answers.businessValueClarity) newErrors.businessValueClarity = 'Please select valuation clarity';
        if (!answers.mostImportant) newErrors.mostImportant = 'Please select your primary goal';
        break;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = async () => {
    if (!validateStep(currentStep)) return;

    if (currentStep < TOTAL_STEPS - 1) {
      const nextStep = currentStep + 1;
      trackQuizStepCompleted(currentStep, TOTAL_STEPS);
      setCurrentStep(nextStep);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    trackQuizStepCompleted(currentStep, TOTAL_STEPS);
    trackQuizCompleted({ ...answers, ...lead });
    trackFunnelLeadCaptured({
      name: lead.firstName,
      company: lead.companyName,
      email: lead.email,
      ...getUtmForAnalytics(),
    });

    setIsSubmitting(true);
    setSubmissionError('');
    const scoreAnswers = answers as unknown as Record<string, string>;
    const aiReadiness = calculateAiReadinessScore(scoreAnswers);
    const exitReadiness = calculateExitReadinessScore(scoreAnswers);
    const hiddenProfitEstimate = calculateHiddenProfitEstimate(scoreAnswers);
    const primaryLeak = getPrimaryLeak(scoreAnswers);
    const recommendedMission = getTopMissions(scoreAnswers)[0];
    const qualification = calculateQualification(scoreAnswers, calculateDollarEstimates(scoreAnswers));
    const recovery = calculateFixedHiddenProfitRecoveryScore(scoreAnswers);
    const attribution = getUtmForAnalytics();

    try {
      const response = await fetch('/.netlify/functions/audit-submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          submissionVersion: 'hidden-profit-v1',
          experiment_id: ASSESSMENT_EXPERIMENT_ID,
          variant: 'a',
          adaptive_path: '',
          leadCapture: lead,
          answers,
          scores: { aiReadiness, recoveryScore: recovery.score, exitReadiness },
          hiddenProfitEstimate,
          primaryLeak,
          recommendedMission,
          qualification,
          attribution,
          consent,
          consentText: 'I agree to receive my Hidden Profit Check-Up results by email from Lillian Management LLC. Optional marketing text/call consent is separately selected. Consent is not a condition of purchase. Message frequency varies; message and data rates may apply. Reply STOP to opt out or HELP for help.',
          consentTimestamp: new Date().toISOString(),
        }),
      });
      const body = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(body.error || 'Unable to save your assessment');
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify({ lead, answers, consent, assessmentVariant: 'a', recoveryScore: recovery.score }));
      navigate(body.mode === 'local-mock' ? '/hidden-profit/results' : `/hidden-profit/results/${body.resultToken}`);
    } catch (error) {
      console.error('Hidden Profit funnel submission failed:', error);
      setSubmissionError('We could not save your assessment yet. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const stepLabels = ['About You', 'Business', 'customers & Calls', 'Follow-Up', 'Systems', 'Exit'];

  return (
    <div className="min-h-[80vh] bg-[#03070a] text-[#ebf4f8]">
      <div className="mx-auto max-w-3xl px-4 pb-20 pt-6 sm:px-6 lg:px-8">
        {/* Header / logo */}
        <div className="mb-6 flex items-center justify-between">
          <Link to="/hidden-profit" className="inline-flex items-center gap-3 text-sm font-semibold tracking-[0.2em] text-[#a5c2cf] uppercase">
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#032636] bg-[#08131a]">
              <img src="/Lillian_Head_White_192x192.png" alt="Lillian Management" className="h-6 w-6 object-contain" />
            </span>
          </Link>
          <Link to="/hidden-profit" className="text-sm text-[#a5c2cf] transition hover:text-[#69d4ff]">
            ← Back
          </Link>
        </div>

        {/* Progress stepper */}
        {currentStep > 0 && <ProgressStepper currentStep={currentStep} steps={stepLabels} />}

        {/* Card */}
        {submissionError && <p className="mb-4 rounded-md border border-[#ff9db8]/40 bg-[#3b1625] px-4 py-3 text-sm text-[#ffb5c8]" role="alert">{submissionError}</p>}
        <div className="mb-6 rounded-lg border border-[#193341] bg-[#050f15] p-6 sm:p-8">
          {currentStep === 0 && (
            <LeadCaptureStep lead={lead} consent={consent} onChange={handleLeadChange} onConsentChange={handleConsentChange} errors={errors} emailError={emailError} />
          )}
          {currentStep === 1 && <Step1Business answers={answers} onChange={handleAnswerChange} errors={errors} />}
          {currentStep === 2 && <Step2LeadsAndCalls answers={answers} onChange={handleAnswerChange} errors={errors} />}
          {currentStep === 3 && <Step3FollowUp answers={answers} onChange={handleAnswerChange} errors={errors} />}
          {currentStep === 4 && <Step4Systems answers={answers} onChange={handleAnswerChange} onCheckboxChange={handleCheckboxChange} errors={errors} />}
          {currentStep === 5 && <Step5Exit answers={answers} onChange={handleAnswerChange} errors={errors} />}
        </div>

        {/* Nav buttons */}
        <div className="flex justify-between">
          <button
            onClick={handleBack}
            disabled={currentStep === 0}
            className="inline-flex items-center justify-center rounded-md border border-[#21424f] px-4 py-2 text-sm font-medium text-[#9fc5d6] transition hover:border-[#69d4ff] hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ArrowLeft className="mr-1 h-4 w-4" /> Back
          </button>
          <button
            onClick={handleNext}
            disabled={isSubmitting}
            className="inline-flex items-center justify-center rounded-md bg-[#69d4ff] px-6 py-2 text-sm font-semibold text-[#03131b] transition hover:bg-[#bfe8ff] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? 'Saving Your Results…' : currentStep === 0 ? 'Start Assessment' : currentStep === TOTAL_STEPS - 1 ? 'See My Results' : 'Next'}
            <ArrowRight className="ml-1 h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Progress Stepper
// ─────────────────────────────────────────────────────────────────────────────

function ProgressStepper({ currentStep, steps }: { currentStep: number; steps: string[] }) {
  return (
    <div className="mb-8">
      <div className="flex items-center justify-between">
        {steps.map((step, index) => {
          const stepNumber = index + 1;
          const isActive = stepNumber === currentStep;
          const isCompleted = stepNumber < currentStep;
          return (
            <div key={stepNumber} className="flex flex-1 items-center">
              <div className="flex flex-col items-center">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-full font-semibold transition ${
                    isActive
                      ? 'bg-[#69d4ff] text-[#03131b]'
                      : isCompleted
                        ? 'bg-[#0a7d3e] text-white'
                        : 'bg-[#0d1e26] text-[#5c8896]'
                  }`}
                  aria-current={isActive ? 'step' : undefined}
                >
                  {isCompleted ? '✓' : stepNumber}
                </div>
                <span className="mt-2 max-w-[64px] text-center text-[10px] text-[#7a9caa] sm:text-xs sm:max-w-[80px]">{step}</span>
              </div>
              {index < steps.length - 1 && (
                <div className={`mx-1 h-1 flex-1 rounded-full transition sm:mx-2 ${isCompleted ? 'bg-[#0a7d3e]' : 'bg-[#0d1e26]'}`} />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Step 0: customer Capture
// ─────────────────────────────────────────────────────────────────────────────

function LeadCaptureStep({ lead, consent, onChange, onConsentChange, errors, emailError }: {
  lead: LeadCapture;
  consent: CommunicationConsent;
  onChange: (field: keyof LeadCapture, value: string) => void;
  onConsentChange: (field: keyof CommunicationConsent, checked: boolean) => void;
  errors: Record<string, string>;
  emailError: string;
}) {
  return (
    <div className="space-y-5">
      <div>
        <h2 className="mb-2 text-2xl font-bold text-white">Get Your Free Hidden Profit Assessment</h2>
        <p className="text-sm text-[#7a9caa]">
          Tell us where to send the results and we&apos;ll personalize the report for your business.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="lead-firstName" className={LABEL_CLASS}>First Name <span className="text-[#ff9db8]">*</span></label>
          <input
            id="lead-firstName"
            className={INPUT_CLASS}
            value={lead.firstName}
            onChange={(e) => onChange('firstName', e.target.value)}
            placeholder="John"
            aria-required="true"
            aria-invalid={!!errors.firstName}
          />
          {errors.firstName && <p className="mt-1 text-xs text-[#ff9db8]">{errors.firstName}</p>}
        </div>
        <div>
          <label htmlFor="lead-companyName" className={LABEL_CLASS}>Company Name <span className="text-[#ff9db8]">*</span></label>
          <input
            id="lead-companyName"
            className={INPUT_CLASS}
            value={lead.companyName}
            onChange={(e) => onChange('companyName', e.target.value)}
            placeholder="Acme HVAC"
            aria-required="true"
            aria-invalid={!!errors.companyName}
          />
          {errors.companyName && <p className="mt-1 text-xs text-[#ff9db8]">{errors.companyName}</p>}
        </div>
        <div>
          <label htmlFor="lead-email" className={LABEL_CLASS}>Work Email <span className="text-[#ff9db8]">*</span></label>
          <input
            id="lead-email"
            type="email"
            className={INPUT_CLASS}
            value={lead.email}
            onChange={(e) => onChange('email', e.target.value)}
            placeholder="john@acme.com"
            aria-required="true"
            aria-invalid={!!errors.email}
          />
          {(errors.email || emailError) && <p className="mt-1 text-xs text-[#ff9db8]">{errors.email || emailError}</p>}
        </div>
        <div>
          <label htmlFor="lead-phone" className={LABEL_CLASS}>Phone <span className="text-[#7a9caa]">(optional)</span></label>
          <input
            id="lead-phone"
            className={INPUT_CLASS}
            value={lead.phone}
            onChange={(e) => onChange('phone', e.target.value)}
            placeholder="(312) 555-1212"
          />
        </div>
      </div>

      <div>
        <label htmlFor="lead-website" className={LABEL_CLASS}>Website <span className="text-[#7a9caa]">(optional)</span></label>
        <input
          id="lead-website"
          className={INPUT_CLASS}
          value={lead.website}
          onChange={(e) => onChange('website', e.target.value)}
          placeholder="acme.com"
        />
      </div>

      <div className="space-y-3 rounded-xl border border-[#21424f] bg-[#00770010] p-4">
        <label className="flex cursor-pointer items-start gap-2 text-xs text-[#cad8df]">
          <input type="checkbox" checked={consent.resultsEmail} onChange={(e) => onConsentChange('resultsEmail', e.target.checked)} className={`${CHECKBOX_INPUT} mt-0.5`} />
          <span>I agree to receive my Hidden Profit Check-Up results by email from Lillian Management LLC. <Link to="/privacy" className="text-[#69d4ff] underline">Privacy Policy</Link> and <Link to="/terms" className="text-[#69d4ff] underline">Terms</Link> apply.</span>
        </label>
        {errors.resultsEmail && <p className="text-xs text-[#ff9db8]">{errors.resultsEmail}</p>}
        <label className="flex cursor-pointer items-start gap-2 text-xs text-[#cad8df]">
          <input type="checkbox" checked={consent.sms} onChange={(e) => onConsentChange('sms', e.target.checked)} className={`${CHECKBOX_INPUT} mt-0.5`} />
          <span>Optional SMS consent: By providing your phone number, you agree to receive SMS (e.g., Marketing, Customer Care) from Lillian Management LLC. Message frequency may vary. Standard Message and Data Rates may apply. Reply STOP to opt out. Reply HELP for help. <Link to="/privacy" className="text-[#69d4ff] underline">Privacy Policy</Link> and <Link to="/terms" className="text-[#69d4ff] underline">Terms of Service</Link> apply. Consent is separate and is not a condition of purchase.</span>
        </label>
        <label className="flex cursor-pointer items-start gap-2 text-xs text-[#cad8df]">
          <input type="checkbox" checked={consent.call} onChange={(e) => onConsentChange('call', e.target.checked)} className={`${CHECKBOX_INPUT} mt-0.5`} />
          <span>Optional: I agree to receive marketing calls from Lillian Management LLC, including calls that may use an autodialer or prerecorded/artificial voice where permitted by law. Consent is not a condition of purchase.</span>
        </label>
        <p className="text-xs text-[#7a9caa]">You can opt out of marketing email using its unsubscribe link, or contact support@lillianmgmt.com. We do not sell your information.</p>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Step 1: Business Snapshot
// ─────────────────────────────────────────────────────────────────────────────

function Step1Business({ answers, onChange, errors }: {
  answers: QuizAnswers;
  onChange: (field: string, value: string) => void;
  errors: Record<string, string>;
}) {
  return (
    <div className="space-y-5">
      <div>
        <h2 className="mb-2 text-2xl font-bold text-white">Business Snapshot</h2>
        <p className="text-sm text-[#7a9caa]">This helps us compare you to peers and scale our recommendations.</p>
      </div>
      <div>
        <label htmlFor="q-industry" className={LABEL_CLASS}>Industry</label>
        <SelectInput id="q-industry" labelId="q-industry" value={answers.industry} options={INDUSTRIES} placeholder="Select industry" onChange={(v) => onChange('industry', v)} />
        {errors.industry && <p className="mt-1 text-xs text-[#ff9db8]">{errors.industry}</p>}
      </div>
      <div>
        <label htmlFor="q-revenue" className={LABEL_CLASS}>Annual Revenue Range</label>
        <SelectInput id="q-revenue" labelId="q-revenue" value={answers.revenueRange} options={REVENUE_RANGES} placeholder="Select revenue range" onChange={(v) => onChange('revenueRange', v)} />
        {errors.revenueRange && <p className="mt-1 text-xs text-[#ff9db8]">{errors.revenueRange}</p>}
      </div>
      <div>
        <label htmlFor="q-techs" className={LABEL_CLASS}>Number of Field Techs or Crews</label>
        <SelectInput id="q-techs" labelId="q-techs" value={answers.fieldTechsCount} options={['1–3', '4–9', '10–19', '20+']} placeholder="Select count" onChange={(v) => onChange('fieldTechsCount', v)} />
        {errors.fieldTechsCount && <p className="mt-1 text-xs text-[#ff9db8]">{errors.fieldTechsCount}</p>}
      </div>
      <div>
        <label htmlFor="q-years" className={LABEL_CLASS}>Years in Business</label>
        <SelectInput id="q-years" labelId="q-years" value={answers.yearsInBusiness} options={YEARS_OPTIONS} placeholder="Select years" onChange={(v) => onChange('yearsInBusiness', v)} />
        {errors.yearsInBusiness && <p className="mt-1 text-xs text-[#ff9db8]">{errors.yearsInBusiness}</p>}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Step 2: Customer Requests & Calls
// ─────────────────────────────────────────────────────────────────────────────

function Step2LeadsAndCalls({ answers, onChange, errors }: {
  answers: QuizAnswers;
  onChange: (field: string, value: string) => void;
  errors: Record<string, string>;
}) {
  return (
    <div className="space-y-5">
      <div>
        <h2 className="mb-2 text-2xl font-bold text-white">customers &amp; Calls</h2>
        <p className="text-sm text-[#7a9caa]">How much revenue comes in through the phone, and how much slips through the cracks?</p>
      </div>
      <div>
        <label htmlFor="q-customers" className={LABEL_CLASS}>Average New customers Per Month</label>
        <SelectInput id="q-leads" labelId="q-leads" value={answers.avgLeadsPerMonth} options={['Fewer than 10', '10–49', '50–99', '100+']} placeholder="Select range" onChange={(v) => onChange('avgLeadsPerMonth', v)} />
        {errors.avgLeadsPerMonth && <p className="mt-1 text-xs text-[#ff9db8]">{errors.avgLeadsPerMonth}</p>}
      </div>
      <fieldset>
        <span className={LABEL_CLASS}>Who Usually Answers Your Phones?</span>
        <div className="space-y-2">
          {['Owner / family member', 'Office staff / dispatcher', 'Call center / answering service', 'AI / virtual receptionist'].map((option) => (
            <label key={option} className={RADIO_LABEL}>
              <input type="radio" name="phoneAnswering" value={option} checked={answers.phoneAnswering === option} onChange={(e) => onChange('phoneAnswering', e.target.value)} className={RADIO_INPUT} />
              <span>{option}</span>
            </label>
          ))}
        </div>
        {errors.phoneAnswering && <p className="mt-1 text-xs text-[#ff9db8]">{errors.phoneAnswering}</p>}
      </fieldset>
      <div>
        <span className={LABEL_CLASS}>Roughly What % of Calls Go Unanswered or to Voicemail During Business Hours?</span>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {MISSED_CALLS_OPTIONS.map((option) => (
            <label key={option} className={`${RADIO_LABEL} rounded-lg border ${answers.missedCallsPercent === option ? 'border-[#69d4ff] bg-[#022e41]' : 'border-[#21424f] bg-[#040b10]'} px-3 py-2 text-sm`}>
              <input type="radio" name="missedCallsPercent" value={option} checked={answers.missedCallsPercent === option} onChange={(e) => onChange('missedCallsPercent', e.target.value)} className={RADIO_INPUT} />
              <span>{option}</span>
            </label>
          ))}
        </div>
        {errors.missedCallsPercent && <p className="mt-1 text-xs text-[#ff9db8]">{errors.missedCallsPercent}</p>}
      </div>
      <fieldset>
        <span className={LABEL_CLASS}>Do You Consistently Track Where customers Come From?</span>
        <div className="space-y-2">
          {['No', 'Sometimes / manually', 'Yes, fully tracked'].map((option) => (
            <label key={option} className={RADIO_LABEL}>
              <input type="radio" name="leadTracking" value={option} checked={answers.leadTracking === option} onChange={(e) => onChange('leadTracking', e.target.value)} className={RADIO_INPUT} />
              <span>{option}</span>
            </label>
          ))}
        </div>
        {errors.leadTracking && <p className="mt-1 text-xs text-[#ff9db8]">{errors.leadTracking}</p>}
      </fieldset>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Step 3: Follow-Up & Reactivation
// ─────────────────────────────────────────────────────────────────────────────

function Step3FollowUp({ answers, onChange, errors }: {
  answers: QuizAnswers;
  onChange: (field: string, value: string) => void;
  errors: Record<string, string>;
}) {
  return (
    <div className="space-y-5">
      <div>
        <h2 className="mb-2 text-2xl font-bold text-white">Follow-Up &amp; Reactivation</h2>
        <p className="text-sm text-[#7a9caa]">Are you squeezing the full value from every customer and past customer?</p>
      </div>
      <fieldset>
        <span className={LABEL_CLASS}>Do You Have a Structured Follow-Up Process for Estimates?</span>
        <div className="space-y-2">
          {['No follow-up', 'Manual follow-up', 'Automated follow-up'].map((option) => (
            <label key={option} className={RADIO_LABEL}>
              <input type="radio" name="estimateFollowUp" value={option} checked={answers.estimateFollowUp === option} onChange={(e) => onChange('estimateFollowUp', e.target.value)} className={RADIO_INPUT} />
              <span>{option}</span>
            </label>
          ))}
        </div>
        {errors.estimateFollowUp && <p className="mt-1 text-xs text-[#ff9db8]">{errors.estimateFollowUp}</p>}
      </fieldset>
      <fieldset>
        <span className={LABEL_CLASS}>How Often Do You Reach Out to Past Customers?</span>
        <div className="space-y-2">
          {['Never', 'Once per year', 'Multiple times per year'].map((option) => (
            <label key={option} className={RADIO_LABEL}>
              <input type="radio" name="pastCustomerOutreach" value={option} checked={answers.pastCustomerOutreach === option} onChange={(e) => onChange('pastCustomerOutreach', e.target.value)} className={RADIO_INPUT} />
              <span>{option}</span>
            </label>
          ))}
        </div>
        {errors.pastCustomerOutreach && <p className="mt-1 text-xs text-[#ff9db8]">{errors.pastCustomerOutreach}</p>}
      </fieldset>
      <div>
        <span className={LABEL_CLASS}>How Many Past Customers Do You Have on File?</span>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {PAST_CUSTOMER_COUNTS.map((option) => (
            <label key={option} className={`${RADIO_LABEL} rounded-lg border ${answers.pastCustomerCount === option ? 'border-[#69d4ff] bg-[#022e41]' : 'border-[#21424f] bg-[#040b10]'} px-3 py-2 text-sm`}>
              <input type="radio" name="pastCustomerCount" value={option} checked={answers.pastCustomerCount === option} onChange={(e) => onChange('pastCustomerCount', e.target.value)} className={RADIO_INPUT} />
              <span>{option}</span>
            </label>
          ))}
        </div>
        {errors.pastCustomerCount && <p className="mt-1 text-xs text-[#ff9db8]">{errors.pastCustomerCount}</p>}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Step 4: Systems & Data
// ─────────────────────────────────────────────────────────────────────────────

function Step4Systems({ answers, onChange, onCheckboxChange, errors }: {
  answers: QuizAnswers;
  onChange: (field: string, value: string) => void;
  onCheckboxChange: (field: string, value: string, checked: boolean) => void;
  errors: Record<string, string>;
}) {
  const tools = ['Google Sheets / paper', 'Jobber', 'ServiceTitan', 'Housecall Pro', 'Other CRM', 'Not sure'];
  return (
    <div className="space-y-5">
      <div>
        <h2 className="mb-2 text-2xl font-bold text-white">Systems &amp; Data</h2>
        <p className="text-sm text-[#7a9caa]">This shows us how much cleanup is needed before a buyer or partner will take your numbers seriously.</p>
      </div>
      <fieldset>
        <span className={LABEL_CLASS}>Which Tools Do You Use to Manage Jobs and Customers?</span>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {tools.map((tool) => (
            <label key={tool} className={`${RADIO_LABEL} rounded-lg border ${answers.toolsUsed.includes(tool) ? 'border-[#69d4ff] bg-[#022e41]' : 'border-[#21424f] bg-[#040b10]'} px-3 py-2 text-sm`}>
              <input type="checkbox" checked={answers.toolsUsed.includes(tool)} onChange={(e) => onCheckboxChange('toolsUsed', tool, e.target.checked)} className={CHECKBOX_INPUT} />
              <span>{tool}</span>
            </label>
          ))}
        </div>
        {errors.toolsUsed && <p className="mt-1 text-xs text-[#ff9db8]">{errors.toolsUsed}</p>}
      </fieldset>
      <fieldset>
        <span className={LABEL_CLASS}>Can You See Key Numbers in One Dashboard Today?</span>
        <div className="space-y-2">
          {['No', 'Kind of', 'Yes'].map((option) => (
            <label key={option} className={RADIO_LABEL}>
              <input type="radio" name="dashboardAccess" value={option} checked={answers.dashboardAccess === option} onChange={(e) => onChange('dashboardAccess', e.target.value)} className={RADIO_INPUT} />
              <span>{option}</span>
            </label>
          ))}
        </div>
        {errors.dashboardAccess && <p className="mt-1 text-xs text-[#ff9db8]">{errors.dashboardAccess}</p>}
      </fieldset>
      <div>
        <span className={LABEL_CLASS}>How Organized Are Your Key Documents?</span>
        <div className="space-y-2">
          {['Everything is easy to find', "We can find most things, but it's scattered", "It's a mess"].map((option) => (
            <label key={option} className={RADIO_LABEL}>
              <input type="radio" name="documentOrganization" value={option} checked={answers.documentOrganization === option} onChange={(e) => onChange('documentOrganization', e.target.value)} className={RADIO_INPUT} />
              <span>{option}</span>
            </label>
          ))}
        </div>
        {errors.documentOrganization && <p className="mt-1 text-xs text-[#ff9db8]">{errors.documentOrganization}</p>}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Step 5: Exit & Intent
// ─────────────────────────────────────────────────────────────────────────────

function Step5Exit({ answers, onChange, errors }: {
  answers: QuizAnswers;
  onChange: (field: string, value: string) => void;
  errors: Record<string, string>;
}) {
  return (
    <div className="space-y-5">
      <div>
        <h2 className="mb-2 text-2xl font-bold text-white">Exit &amp; Goals</h2>
        <p className="text-sm text-[#7a9caa]">This helps us prioritize missions that match your timeline and goals.</p>
      </div>
      <div>
        <span className={LABEL_CLASS}>When Would You Ideally Like to Step Back or Sell?</span>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {EXIT_TIMELINE_OPTIONS.map((option) => (
            <label key={option} className={`${RADIO_LABEL} rounded-lg border ${answers.exitTimeline === option ? 'border-[#69d4ff] bg-[#022e41]' : 'border-[#21424f] bg-[#040b10]'} px-3 py-2 text-sm`}>
              <input type="radio" name="exitTimeline" value={option} checked={answers.exitTimeline === option} onChange={(e) => onChange('exitTimeline', e.target.value)} className={RADIO_INPUT} />
              <span>{option}</span>
            </label>
          ))}
        </div>
        {errors.exitTimeline && <p className="mt-1 text-xs text-[#ff9db8]">{errors.exitTimeline}</p>}
      </div>
      <fieldset>
        <span className={LABEL_CLASS}>How Clear Are You on What Your Business Is Worth?</span>
        <div className="space-y-2">
          {['No idea', 'Rough estimate', 'Very clear'].map((option) => (
            <label key={option} className={RADIO_LABEL}>
              <input type="radio" name="businessValueClarity" value={option} checked={answers.businessValueClarity === option} onChange={(e) => onChange('businessValueClarity', e.target.value)} className={RADIO_INPUT} />
              <span>{option}</span>
            </label>
          ))}
        </div>
        {errors.businessValueClarity && <p className="mt-1 text-xs text-[#ff9db8]">{errors.businessValueClarity}</p>}
      </fieldset>
      <fieldset>
        <span className={LABEL_CLASS}>What&apos;s Most Important to You Right Now?</span>
        <div className="space-y-2">
          {['More profit', 'More time', 'Get sell-ready', 'Succession planning'].map((option) => (
            <label key={option} className={RADIO_LABEL}>
              <input type="radio" name="mostImportant" value={option} checked={answers.mostImportant === option} onChange={(e) => onChange('mostImportant', e.target.value)} className={RADIO_INPUT} />
              <span>{option}</span>
            </label>
          ))}
        </div>
        {errors.mostImportant && <p className="mt-1 text-xs text-[#ff9db8]">{errors.mostImportant}</p>}
      </fieldset>
    </div>
  );
}