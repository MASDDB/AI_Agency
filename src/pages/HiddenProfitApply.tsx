import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { calculateQualification } from '../lib/qualificationUtils';
import type { QualificationResult } from '../lib/qualificationUtils';
import { calculateDollarEstimates } from '../lib/scoreUtils';
import type { DollarEstimates } from '../lib/scoreUtils';
import { trackEvent } from '../lib/analytics';
import { trackFunnelPageView, trackBookingClicked, trackQualificationTierShown } from '../lib/funnelAnalytics';
import { appendUtmToUrl } from '../lib/utmUtils';
import { QualificationBadge } from '../components/hiddenprofit/QualificationBadge';

const BOOKING_URL = 'https://cal.com/derrick-barnett-kxiqoc/30min';

const TRADES = ['HVAC', 'Plumbing', 'Electrical', 'Roofing', 'Landscaping', 'General Contracting', 'Other'];
const REVENUE_RANGES = ['< $500k', '$500k – $1M', '$1M – $3M', '$3M – $5M', '$5M+'];
const EMPLOYEE_RANGES = ['1–4', '5–10', '11–20', '21–50', '50+'];
const EXIT_TIMELINES = ['Keep indefinitely', '5+ years', '3–5 years', '1–3 years', 'Within 1 year'];
const BUYING_INTENT = [
  'Yes',
  'Possibly, if the economics make sense',
  'Not currently',
];

interface QualificationForm {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  companyName: string;
  website: string;
  trade: string;
  cityState: string;
  annualRevenue: string;
  employeeCount: string;
  monthlyLeadVolume: string;
  databaseSize: string;
  averageTicket: string;
  biggestBottleneck: string;
  ownerInvolvement: string;
  exitTimeline: string;
  biggestObjective: string;
  buyingIntent: string;
  smsConsent: boolean;
}

const INITIAL_FORM: QualificationForm = {
  firstName: '', lastName: '', email: '', phone: '', companyName: '',
  website: '', trade: '', cityState: '', annualRevenue: '', employeeCount: '',
  monthlyLeadVolume: '', databaseSize: '', averageTicket: '', biggestBottleneck: '',
  ownerInvolvement: '', exitTimeline: '', biggestObjective: '', buyingIntent: '', smsConsent: false,
};

const LABEL = 'mb-2 block text-sm font-medium text-ink-soft';
const INPUT = 'w-full rounded-md border border-line bg-page px-3 py-2 text-ink placeholder-ink-faint outline-none transition focus:border-accent';
const SELECT = INPUT;

export default function HiddenProfitApply(): React.ReactElement {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [form, setForm] = useState<QualificationForm>(INITIAL_FORM);
  const [qualification, setQualification] = useState<QualificationResult | null>(null);
  const [errors, setErrors] = useState<Record<string, boolean>>({});

  useEffect(() => {
    trackFunnelPageView('hidden_profit_apply');
    trackEvent('application_started');

    // Pre-fill from quiz results passed via URL params
    const prefill: Partial<QualificationForm> = {};
    const firstName = searchParams.get('first_name');
    const email = searchParams.get('email');
    const company = searchParams.get('company');
    const phone = searchParams.get('phone');
    const website = searchParams.get('website');
    const trade = searchParams.get('trade');
    const revenue = searchParams.get('revenue');
    const exitTimeline = searchParams.get('exit');
    const db = searchParams.get('db_size');
    const leads = searchParams.get('leads');

    if (firstName) prefill.firstName = firstName;
    if (email) prefill.email = email;
    if (company) prefill.companyName = company;
    if (phone) prefill.phone = phone;
    if (website) prefill.website = website;
    if (trade) prefill.trade = trade;
    if (revenue) prefill.annualRevenue = revenue;
    if (exitTimeline) prefill.exitTimeline = exitTimeline;
    if (db) prefill.databaseSize = db;
    if (leads) prefill.monthlyLeadVolume = leads;

    if (Object.keys(prefill).length > 0) {
      setForm(prev => ({ ...prev, ...prefill }));
    }
  }, [searchParams]);

  const handleChange = useCallback((field: keyof QualificationForm, value: string): void => {
    setForm(prev => ({ ...prev, [field]: value }));
    setErrors(prev => ({ ...prev, [field]: false }));
  }, []);

  const validateForm = (): boolean => {
    const required: (keyof QualificationForm)[] = [
      'firstName', 'lastName', 'email', 'phone', 'companyName',
      'trade', 'cityState', 'annualRevenue', 'employeeCount',
      'exitTimeline', 'buyingIntent',
    ];
    const newErrors: Record<string, boolean> = {};
    for (const field of required) {
      if (!form[field]) newErrors[field] = true;
    }
    // Email validation
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = true;
    }
    // Phone validation
    if (form.phone && form.phone.replace(/\D/g, '').length < 10) {
      newErrors.phone = true;
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent): void => {
    e.preventDefault();
    if (!validateForm()) return;

    // Build answers object for qualification scoring
    const answers: Record<string, string> = {
      revenueRange: form.annualRevenue,
      exitTimeline: form.exitTimeline,
      pastCustomerCount: form.databaseSize,
      avgLeadsPerMonth: form.monthlyLeadVolume,
      ownerDependence: form.ownerInvolvement,
    };

    const dollarEstimates: DollarEstimates = calculateDollarEstimates(answers);
    const result = calculateQualification(answers, dollarEstimates);
    setQualification(result);

    trackEvent('application_completed', { tier: result.tier, priorityScore: result.priorityScore });
    trackQualificationTierShown(result.tier, result.reasons);

    if (result.tier === 'A') {
      trackEvent('qualified_tier_a');
    } else if (result.tier === 'B') {
      trackEvent('qualified_tier_b');
    } else {
      trackEvent('qualified_tier_c');
    }
  };

  const buildBookingUrl = (): string => {
    if (!qualification) return BOOKING_URL;
    const params = new URLSearchParams();
    if (form.firstName) params.set('name', `${form.firstName} ${form.lastName}`);
    if (form.email) params.set('email', form.email);
    if (form.companyName) params.set('a1', form.companyName);
    if (form.phone) params.set('a2', form.phone);
    if (form.trade) params.set('a3', form.trade);
    if (form.annualRevenue) params.set('a4', form.annualRevenue);
    if (qualification.tier) params.set('a5', `Tier ${qualification.tier}`);
    const query = params.toString();
    const base = query ? `${BOOKING_URL}?${query}` : BOOKING_URL;
    return appendUtmToUrl(base);
  };

  const handleBookClick = (): void => {
    trackBookingClicked('apply_page', qualification?.tier);
    navigate(`/hidden-profit/book?${new URLSearchParams({
      first_name: form.firstName,
      last_name: form.lastName,
      email: form.email,
      phone: form.phone,
      company: form.companyName,
      trade: form.trade,
      tier: qualification?.tier ?? 'B',
    }).toString()}`);
  };

  // ── Qualification Results View ──────────────────────────────────────
  if (qualification) {
    const bookingHref = buildBookingUrl();
    return (
      <div className="min-h-[80vh] bg-page text-ink">
        <section className="mx-auto max-w-3xl px-4 pb-16 pt-12 sm:px-6 lg:px-8">
          <QualificationBadge qualification={qualification} />

          <h1 className="mb-4 text-3xl font-bold text-ink sm:text-4xl">
            {qualification.tier === 'A' && 'You Qualify for a Hidden Profit Review'}
            {qualification.tier === 'B' && 'You May Be a Good Fit'}
            {qualification.tier === 'C' && 'Thanks for Your Interest'}
          </h1>

          <p className="mb-8 text-lg text-ink-soft">{qualification.description}</p>

          {/* Reasons */}
          {qualification.reasons.length > 0 && (
            <div className="mb-8 rounded-2xl border border-line bg-surface p-6">
              <h2 className="mb-4 text-sm font-semibold  text-accent">Why We See Fit</h2>
              <ul className="space-y-2">
                {qualification.reasons.map((reason, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-ink-soft">
                    <span className="mt-0.5 text-accent">✓</span>
                    <span>{reason}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Priority score */}
          <div className="mb-8 rounded-2xl border border-line bg-page p-6">
            <div className="text-sm font-semibold  text-ink-faint">Qualification Score</div>
            <div className="mt-2 text-4xl font-bold text-accent">{qualification.priorityScore}<span className="text-xl text-ink-faint">/100</span></div>
          </div>

          {/* CTA based on tier */}
          {qualification.tier === 'A' || qualification.tier === 'B' ? (
            <div className="space-y-4">
              <div className="rounded-2xl border border-line bg-surface p-6">
                <h2 className="mb-2 text-xl font-bold text-ink">Book Your Hidden Profit Review</h2>
                <p className="mb-4 text-sm text-ink-soft">
                  This is not a sales call. We'll review your diagnostic results, validate your estimated profit leakage,
                  identify your first Revenue Recovery Mission, and determine whether Lillian Management can create measurable ROI.
                </p>
                <p className="mb-4 text-sm text-ink-faint">Approximately 30 minutes. No obligation.</p>
                <button
                  onClick={handleBookClick}
                  className="inline-flex w-full items-center justify-center rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-ink transition hover:bg-accent sm:w-auto"
                >
                  Book My Hidden Profit Review
                </button>
                <a
                  href={bookingHref}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 block text-center text-sm text-accent hover:text-accent underline"
                >
                  Or book directly on the calendar →
                </a>
              </div>
            </div>
          ) : (
            <div className="rounded-2xl border border-line bg-page p-6">
              <h2 className="mb-2 text-xl font-bold text-ink">What Happens Next</h2>
              <p className="text-sm text-ink-soft">
                Based on your responses, your business may benefit from some of our resources before a full Hidden Profit Review.
                We'll send you relevant guides and check in periodically. When you're ready for a deeper conversation, we'll be here.
              </p>
              <button
                onClick={() => navigate('/hidden-profit')}
                className="mt-4 inline-flex items-center justify-center rounded-md border border-line px-4 py-2 text-sm text-ink-soft hover:border-accent hover:text-ink transition"
              >
                Back to Landing Page
              </button>
            </div>
          )}
        </section>
      </div>
    );
  }

  // ── Qualification Form ──────────────────────────────────────────────
  return (
    <div className="min-h-[80vh] bg-page text-ink">
      <section className="mx-auto max-w-3xl px-4 pb-16 pt-12 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="mb-2 text-3xl font-bold text-ink sm:text-4xl">Apply for a Hidden Profit Review</h1>
          <p className="text-lg text-ink-faint">
            Tell us about your business so we can determine whether there's a strong ROI opportunity for you.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Contact Info */}
          <div className="rounded-2xl border border-line bg-page p-6 sm:p-8">
            <h2 className="mb-4 text-lg font-semibold text-ink">Contact Information</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className={LABEL} htmlFor="firstName">First Name *</label>
                <input id="firstName" className={INPUT} value={form.firstName} onChange={e => handleChange('firstName', e.target.value)} placeholder="John" aria-invalid={!!errors.firstName} />
                {errors.firstName && <p className="mt-1 text-xs text-red-400">First name is required</p>}
              </div>
              <div>
                <label className={LABEL} htmlFor="lastName">Last Name *</label>
                <input id="lastName" className={INPUT} value={form.lastName} onChange={e => handleChange('lastName', e.target.value)} placeholder="Smith" aria-invalid={!!errors.lastName} />
                {errors.lastName && <p className="mt-1 text-xs text-red-400">Last name is required</p>}
              </div>
              <div>
                <label className={LABEL} htmlFor="email">Email *</label>
                <input id="email" type="email" className={INPUT} value={form.email} onChange={e => handleChange('email', e.target.value)} placeholder="john@company.com" aria-invalid={!!errors.email} />
                {errors.email && <p className="mt-1 text-xs text-red-400">Valid email is required</p>}
              </div>
              <div className="sm:col-span-2 rounded-lg border border-line bg-surface p-4">
                <label className="flex items-start gap-3 text-sm text-ink-soft">
                  <input type="checkbox" checked={form.smsConsent} onChange={(e) => setForm(prev => ({ ...prev, smsConsent: e.target.checked }))} className="mt-1 h-4 w-4 rounded border-accent bg-surface text-accent" />
                  <span>By providing your phone number, you agree to receive SMS (e.g., Marketing, Customer Care) from Lillian Management LLC. Message frequency may vary. Standard Message and Data Rates may apply. Reply STOP to opt out. Reply HELP for help. <a href="/privacy" className="text-accent underline">Privacy Policy</a> and <a href="/terms" className="text-accent underline">Terms of Service</a>.</span>
                </label>
                <p className="mt-2 text-xs text-ink-faint">SMS consent is optional, unchecked by default, and separate from the Terms of Service and Privacy Policy.</p>
              </div>
            </div>
          </div>

          {/* Company Info */}
          <div className="rounded-2xl border border-line bg-page p-6 sm:p-8">
            <h2 className="mb-4 text-lg font-semibold text-ink">Company Information</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className={LABEL} htmlFor="companyName">Company Name *</label>
                <input id="companyName" className={INPUT} value={form.companyName} onChange={e => handleChange('companyName', e.target.value)} placeholder="Acme HVAC" aria-invalid={!!errors.companyName} />
                {errors.companyName && <p className="mt-1 text-xs text-red-400">Company name is required</p>}
              </div>
              <div>
                <label className={LABEL} htmlFor="website">Website</label>
                <input id="website" className={INPUT} value={form.website} onChange={e => handleChange('website', e.target.value)} placeholder="acme.com" />
              </div>
              <div>
                <label className={LABEL} htmlFor="trade">Trade *</label>
                <select id="trade" className={SELECT} value={form.trade} onChange={e => handleChange('trade', e.target.value)} aria-invalid={!!errors.trade}>
                  <option value="" disabled>Select trade</option>
                  {TRADES.map(t => <option key={t} value={t} className="bg-page">{t}</option>)}
                </select>
                {errors.trade && <p className="mt-1 text-xs text-red-400">Trade is required</p>}
              </div>
              <div>
                <label className={LABEL} htmlFor="cityState">City / State *</label>
                <input id="cityState" className={INPUT} value={form.cityState} onChange={e => handleChange('cityState', e.target.value)} placeholder="Chicago, IL" aria-invalid={!!errors.cityState} />
                {errors.cityState && <p className="mt-1 text-xs text-red-400">City/State is required</p>}
              </div>
            </div>
          </div>

          {/* Business Metrics */}
          <div className="rounded-2xl border border-line bg-page p-6 sm:p-8">
            <h2 className="mb-4 text-lg font-semibold text-ink">Business Metrics</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className={LABEL} htmlFor="annualRevenue">Approx. Annual Revenue *</label>
                <select id="annualRevenue" className={SELECT} value={form.annualRevenue} onChange={e => handleChange('annualRevenue', e.target.value)} aria-invalid={!!errors.annualRevenue}>
                  <option value="" disabled>Select range</option>
                  {REVENUE_RANGES.map(r => <option key={r} value={r} className="bg-page">{r}</option>)}
                </select>
                {errors.annualRevenue && <p className="mt-1 text-xs text-red-400">Revenue range is required</p>}
              </div>
              <div>
                <label className={LABEL} htmlFor="employeeCount">Employee Count *</label>
                <select id="employeeCount" className={SELECT} value={form.employeeCount} onChange={e => handleChange('employeeCount', e.target.value)} aria-invalid={!!errors.employeeCount}>
                  <option value="" disabled>Select range</option>
                  {EMPLOYEE_RANGES.map(r => <option key={r} value={r} className="bg-page">{r}</option>)}
                </select>
                {errors.employeeCount && <p className="mt-1 text-xs text-red-400">Employee count is required</p>}
              </div>
              <div>
                <label className={LABEL} htmlFor="monthlyLeadVolume">Monthly customer Volume</label>
                <input id="monthlyLeadVolume" type="number" min="0" className={INPUT} value={form.monthlyLeadVolume} onChange={e => handleChange('monthlyLeadVolume', e.target.value)} placeholder="Estimate is fine" />
              </div>
              <div>
                <label className={LABEL} htmlFor="databaseSize">Customer Database Size</label>
                <select id="databaseSize" className={SELECT} value={form.databaseSize} onChange={e => handleChange('databaseSize', e.target.value)}>
                  <option value="" disabled>Select range</option>
                  <option className="bg-page">&lt; 500</option>
                  <option className="bg-page">500 – 2,000</option>
                  <option className="bg-page">2,000 – 5,000</option>
                  <option className="bg-page">5,000+</option>
                </select>
              </div>
              <div>
                <label className={LABEL} htmlFor="averageTicket">Average Ticket / Job Value</label>
                <input id="averageTicket" type="number" min="0" className={INPUT} value={form.averageTicket} onChange={e => handleChange('averageTicket', e.target.value)} placeholder="Estimate is fine" />
              </div>
              <div>
                <label className={LABEL} htmlFor="biggestBottleneck">Biggest Operational Bottleneck</label>
                <select id="biggestBottleneck" className={SELECT} value={form.biggestBottleneck} onChange={e => handleChange('biggestBottleneck', e.target.value)}>
                  <option value="" disabled>Select one</option>
                  <option className="bg-page">Slow customer response</option>
                  <option className="bg-page">Missed calls</option>
                  <option className="bg-page">Dormant customer database</option>
                  <option className="bg-page">Unsold estimates</option>
                  <option className="bg-page">Owner dependence</option>
                  <option className="bg-page">No follow-up process</option>
                  <option className="bg-page">Poor reporting / KPIs</option>
                  <option className="bg-page">Other</option>
                </select>
              </div>
            </div>
          </div>

          {/* Owner & Exit */}
          <div className="rounded-2xl border border-line bg-page p-6 sm:p-8">
            <h2 className="mb-4 text-lg font-semibold text-ink">Owner & Exit Context</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className={LABEL} htmlFor="ownerInvolvement">Owner Involvement</label>
                <select id="ownerInvolvement" className={SELECT} value={form.ownerInvolvement} onChange={e => handleChange('ownerInvolvement', e.target.value)}>
                  <option value="" disabled>Select one</option>
                  <option className="bg-page">It can run without me for weeks</option>
                  <option className="bg-page">It can run without me for a few days</option>
                  <option className="bg-page">I am needed most days</option>
                  <option className="bg-page">I am needed every day</option>
                  <option className="bg-page">The business depends heavily on me</option>
                </select>
              </div>
              <div>
                <label className={LABEL} htmlFor="exitTimeline">Exit Timeline *</label>
                <select id="exitTimeline" className={SELECT} value={form.exitTimeline} onChange={e => handleChange('exitTimeline', e.target.value)} aria-invalid={!!errors.exitTimeline}>
                  <option value="" disabled>Select timeline</option>
                  {EXIT_TIMELINES.map(t => <option key={t} value={t} className="bg-page">{t}</option>)}
                </select>
                {errors.exitTimeline && <p className="mt-1 text-xs text-red-400">Exit timeline is required</p>}
              </div>
              <div className="sm:col-span-2">
                <label className={LABEL} htmlFor="biggestObjective">Biggest Business Objective</label>
                <select id="biggestObjective" className={SELECT} value={form.biggestObjective} onChange={e => handleChange('biggestObjective', e.target.value)}>
                  <option value="" disabled>Select one</option>
                  <option className="bg-page">Increase profit in the next 6–12 months</option>
                  <option className="bg-page">Reduce chaos and get my time back</option>
                  <option className="bg-page">Get the business ready to sell</option>
                  <option className="bg-page">Prepare my family / team to take over</option>
                </select>
              </div>
            </div>
          </div>

          {/* Buying Intent */}
          <div className="rounded-2xl border border-line bg-surface p-6 sm:p-8">
            <label htmlFor="buyingIntent" className="block mb-3 text-base font-medium text-ink">
              If the analysis reveals a strong ROI opportunity, are you prepared to invest in fixing it?
            </label>
            <div className="space-y-2">
              {BUYING_INTENT.map(option => (
                <label key={option} className="flex items-center text-ink-soft cursor-pointer">
                  <input
                    type="radio"
                    name="buyingIntent"
                    value={option}
                    checked={form.buyingIntent === option}
                    onChange={e => handleChange('buyingIntent', e.target.value)}
                    className="mr-3 accent-accent"
                    aria-invalid={!!errors.buyingIntent}
                  />
                  <span>{option}</span>
                </label>
              ))}
            </div>
            {errors.buyingIntent && <p className="mt-2 text-xs text-red-400">Please select your readiness level</p>}
          </div>

          {/* Submit */}
          <div className="flex flex-col items-center gap-4">
            <button
              type="submit"
              className="inline-flex w-full items-center justify-center rounded-lg bg-accent px-8 py-3 text-base font-semibold text-ink transition hover:bg-accent sm:w-auto"
            >
              See My Qualification Result
            </button>
            <p className="text-xs text-ink-faint">No obligation. Your information stays private.</p>
          </div>
        </form>
      </section>
    </div>
  );
}