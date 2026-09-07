import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Phone, Database, FileCheck, TrendingUp, Clock, AlertTriangle, CheckCircle2, Zap } from 'lucide-react';
import {
  trackFunnelPageView,
  trackFunnelStart,
  trackSocialProofViewed,
} from '../lib/funnelAnalytics';
import { captureUtmParams, appendUtmToUrl } from '../lib/utmUtils';
import { EbitdaCalculator } from '../components/hiddenprofit/EbitdaCalculator';
import { CaseStudyCard } from '../components/hiddenprofit/CaseStudyCard';
import { DEFAULT_CASE_STUDIES } from '../data/defaultCaseStudies';
import { FounderSection } from '../components/hiddenprofit/FounderSection';
import { NinetyDaySection } from '../components/hiddenprofit/NinetyDaySection';
import { ObjectionFAQSection } from '../components/hiddenprofit/ObjectionFAQSection';

const BOOKING_URL = 'https://cal.com/derrick-barnett-kxiqoc/30min';

const MISSION_CARDS = [
  { icon: Phone, title: 'AI Reception', body: 'Stop losing revenue to missed calls with 24/7 qualification and booking.', stat: 'Recover up to $120K/yr' },
  { icon: Database, title: 'Cash-Boost', body: 'Re-activate past customers and stale quotes into booked jobs.', stat: '30-day cash recovery' },
  { icon: TrendingUp, title: 'Reviews & Reputation', body: 'Trigger review requests automatically and build buyer-grade social proof.', stat: 'Increase valuation multiple' },
  { icon: FileCheck, title: 'Buyer-Ready Data Room', body: 'Organize financials, SOPs, and contracts so buyers and banks trust the numbers.', stat: 'Add 0.5–1.0x to your multiple' },
];

const PROBLEM_POINTS = [
  { stat: '30%+', label: 'of calls go to voicemail during business hours', detail: 'Each missed call is a job your competitor got.' },
  { stat: '$50K–$250K', label: 'in annual recoverable revenue hiding in plain sight', detail: 'Spread across missed calls, stale estimates, and silent past customers.' },
  { stat: '70%', label: 'of service businesses are too owner-dependent to sell', detail: 'Buyers discount heavily when the business can\'t run without you.' },
  { stat: '2–3x', label: 'difference in sale price between documented and undocumented businesses', detail: 'Clean financials and SOPs directly increase your multiple.' },
];

const SCORE_BENEFITS = [
  'Your AI Readiness Score — how prepared your business is for practical automation',
  'Your Exit Readiness Score — how prepared your business is for a future transition',
  'Your estimated hidden-profit opportunity — a modeled annual range based on your answers',
  'Your biggest priority gap — the area most worth investigating first',
  'Your recommended recovery missions — prioritized actions to review next',
];

const TRUST_BULLETS = [
  'No long-term contracts — prove ROI first',
  'Cancel anytime',
  'Real systems, not software demos',
  'Built for service businesses, not tech companies',
];

export default function HiddenProfitLanding() {
  useEffect(() => {
    captureUtmParams();
    trackFunnelPageView('hidden_profit_landing');
  }, []);

  const bookingHref = appendUtmToUrl(BOOKING_URL);

  const handleStart = (location: string) => {
    trackFunnelStart(location);
  };

  return (
    <div className="bg-[#03070a] text-[#ebf4f8]">
      {/* ── 1. Hero Section ── */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(105,212,255,0.15),_transparent_40%),radial-gradient(circle_at_bottom_right,_rgba(3,38,54,0.6),_transparent_35%)] pointer-events-none" />
        <div className="relative mx-auto max-w-4xl px-6 pb-16 pt-20 text-center md:pb-24 md:pt-28">
          <div className="mx-auto mb-6 inline-flex rounded-full border border-[#0f4f6b] bg-[#022e41] px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#69d4ff]">
            For Service Business Owners
          </div>
          <h1 className="mx-auto max-w-3xl text-4xl leading-tight text-white md:text-6xl" style={{ fontFamily: "'Cormorant Garamond', 'Times New Roman', serif" }}>
            Find the Hidden Profits Your Service Business Is Leaking
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-sm leading-relaxed text-[#a5c2cf] md:text-lg">
            Most service businesses are sitting on <span className="font-semibold text-[#69d4ff]">$50K–$250K</span> in
            recoverable revenue they can&apos;t see. Take the free Hidden Profit Assessment to find your biggest
            opportunity, see the modeled impact, and get a prioritized action plan — no sales call required.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              to="/hidden-profit/quiz"
              onClick={() => handleStart('landing_hero')}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#69d4ff] to-[#032636] px-7 py-3.5 text-sm font-semibold text-white transition hover:opacity-90 sm:text-base"
            >
              Start My Free Assessment <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={bookingHref}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-[#21424f] px-7 py-3.5 text-sm font-medium text-[#9fc5d6] transition hover:border-[#69d4ff] hover:text-white"
            >
              Book a Call Instead
            </a>
          </div>
          <p className="mt-4 text-xs text-[#7a9caa]">Free during early access · No credit card · Results after completion</p>
        </div>
      </section>

      {/* ── 2. Problem Agitation Section ── */}
      <section className="border-y border-[#0e1f28] bg-[#040b10]">
        <div className="mx-auto max-w-5xl px-6 py-16 md:py-20">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#5a2f3f] bg-[#1a0d12] px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-[#ff9db8]">
              <AlertTriangle className="h-3 w-3" />
              The Problem
            </div>
            <h2 className="mx-auto mt-6 max-w-2xl text-3xl font-bold text-white md:text-4xl">
              Your Business Is Profitable. But It&apos;s Leaking.
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm text-[#a5c2cf] md:text-base">
              You work hard. Revenue is coming in. But quietly, in the background, money is flowing out through gaps
              you can&apos;t see because you&apos;re too busy running the business.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {PROBLEM_POINTS.map((point) => (
              <div key={point.stat} className="rounded-2xl border border-[#193341] bg-[#050f15] p-6">
                <div className="text-3xl font-bold text-[#69d4ff]">{point.stat}</div>
                <p className="mt-2 text-sm font-medium text-white">{point.label}</p>
                <p className="mt-1 text-xs text-[#7a9caa]">{point.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 3. What You Get / Score Breakdown ── */}
      <section className="mx-auto max-w-4xl px-6 py-16 md:py-20">
        <div className="text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-[#69d4ff]">The Hidden Profit Assessment</p>
          <h2 className="text-3xl font-bold text-white md:text-4xl" style={{ fontFamily: "'Cormorant Garamond', 'Times New Roman', serif" }}>
            17 Questions. A Clearer Picture.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-[#a5c2cf] md:text-base">
            You answer 17 business questions. We show your readiness scores, modeled hidden-profit opportunity, biggest priority gap, and recommended recovery missions.
          </p>
        </div>

        <div className="mx-auto mt-8 max-w-2xl rounded-2xl border border-[#0b4d66] bg-[#032636] p-6 sm:p-8">
          <h3 className="text-sm font-semibold uppercase tracking-widest text-[#79dcff]">Your Assessment Results</h3>
          <ul className="mt-4 space-y-3">
            {SCORE_BENEFITS.map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm text-[#d2ecf6]">
                <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#4ade80]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8 text-center">
          <Link
            to="/hidden-profit/quiz"
            onClick={() => handleStart('landing_scores_section')}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-[#03131b] transition hover:bg-[#bfe8ff] sm:text-base"
          >
            Get My Scores Now <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* ── 4. Mission Cards ── */}
      <section className="border-y border-[#0e1f28] bg-[#040b10]">
        <div className="mx-auto max-w-5xl px-6 py-16 md:py-20">
          <div className="text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-[#69d4ff]">How We Fix It</p>
            <h2 className="text-3xl font-bold text-white md:text-4xl">Four Missions. One at a Time.</h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm text-[#a5c2cf] md:text-base">
              We don&apos;t overhaul your whole business. We find the biggest leak, fix it with one mission, and compound from there.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {MISSION_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <article key={card.title} className="rounded-2xl border border-[#193341] bg-[#050f15] p-6 transition hover:border-[#0f4f6b]">
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-[#022e41]">
                      <Icon className="h-5 w-5 text-[#69d4ff]" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-white">{card.title}</h3>
                      <p className="mt-1 text-sm text-[#a5c2cf]">{card.body}</p>
                      <p className="mt-3 text-sm font-semibold text-[#4ade80]">{card.stat}</p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 5. How It Works ── */}
      <section className="mx-auto max-w-4xl px-6 py-16 md:py-20">
        <div id="how-it-works" className="text-center">
          <h2 className="text-3xl font-bold text-white md:text-4xl" style={{ fontFamily: "'Cormorant Garamond', 'Times New Roman', serif" }}>
            How It Works
          </h2>
        </div>
        <div className="mx-auto mt-10 max-w-2xl space-y-4">
          {[
            { num: '1', icon: Zap, title: 'Take the Assessment', body: 'Answer 17 business questions about your customers, follow-up, systems, and exit goals.' },
            { num: '2', icon: TrendingUp, title: 'See Your Results', body: 'Your primary leak, estimated annual impact, and recommended first mission — all calculated from your answers.' },
            { num: '3', icon: Phone, title: 'Book a Strategy Call', body: 'If the numbers make sense, book a free 30-minute call. We walk through your results and map the first sprint.' },
            { num: '4', icon: CheckCircle2, title: 'Launch Your First Mission', body: 'We fix the biggest leak first. Measure the ROI. Then decide if you want to activate the next mission.' },
          ].map((step) => {
            const StepIcon = step.icon;
            return (
              <div key={step.num} className="flex gap-4 rounded-xl border border-[#1a3442] bg-[#07131a] p-5">
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#69d4ff] to-[#032636]">
                  <StepIcon className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">{step.title}</h3>
                  <p className="mt-1 text-sm text-[#9ab8c6]">{step.body}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ── 6. Trust / Social Proof Section ── */}
      <section className="border-y border-[#0e1f28] bg-[#040b10]">
        <div className="mx-auto max-w-4xl px-6 py-16 md:py-20">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-white md:text-4xl">No Gimmicks. No Lock-In.</h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm text-[#a5c2cf] md:text-base">
              We earn your business by finding real money first. Then you decide what to do next.
            </p>
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            {TRUST_BULLETS.map((bullet) => (
              <div
                key={bullet}
                onMouseEnter={() => trackSocialProofViewed(bullet)}
                className="inline-flex items-center gap-2 rounded-full border border-[#21424f] bg-[#022e41] px-5 py-2.5 text-sm font-medium text-[#a5c2cf]"
              >
                <CheckCircle2 className="h-4 w-4 text-[#4ade80]" />
                {bullet}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 7. Founder Section ── */}
      <FounderSection />

      {/* ── 8. EBITDA Calculator ── */}
      <section className="border-y border-[#0e1f28] bg-[#040b10]">
        <div className="mx-auto max-w-4xl px-6 py-16 md:py-20">
          <div className="mb-8 text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-[#69d4ff]">Interactive Tool</p>
            <h2 className="text-3xl font-bold text-white md:text-4xl">
              What&apos;s Your Business Actually Worth?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm text-[#a5c2cf] md:text-base">
              Drag the sliders to see how recovering hidden profit directly increases your enterprise value.
              Most owners are surprised by the gap between what they think and what it could be.
            </p>
          </div>
          <EbitdaCalculator />
        </div>
      </section>

      {/* ── 9. Ninety-Day Transformation ── */}
      <NinetyDaySection />

      {/* ── 10. Case Studies ── */}
      <section className="border-y border-[#0e1f28] bg-[#040b10]">
        <div className="mx-auto max-w-5xl px-6 py-16 md:py-20">
          <div className="text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-[#69d4ff]">The Proof</p>
            <h2 className="text-3xl font-bold text-white md:text-4xl">What This Looks Like in Practice</h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm text-[#a5c2cf] md:text-base">
              These are illustrative examples based on industry benchmarks and common patterns we see in service businesses.
              Your results will depend on your specific situation — that&apos;s what the assessment is for.
            </p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {DEFAULT_CASE_STUDIES.map((study, idx) => (
              <CaseStudyCard key={study.id} study={study} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* ── 11. Objection Handling / FAQ ── */}
      <ObjectionFAQSection />

      {/* ── 12. Final CTA ── */}
      <section className="bg-gradient-to-r from-[#022736] via-[#05384b] to-[#012733]">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 px-6 py-16 text-center md:flex-row md:py-20 md:text-left">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#0f4f6b] bg-[#022e41] px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-[#69d4ff]">
              <Clock className="h-3 w-3" />
              Focused Business Check-Up
            </div>
            <h2 className="mt-4 text-3xl text-white md:text-4xl" style={{ fontFamily: "'Cormorant Garamond', 'Times New Roman', serif" }}>
              Stop Guessing. Find Your Hidden Profits Today.
            </h2>
            <p className="mt-3 max-w-xl text-sm text-[#a5c2cf] md:text-base">
              You&apos;ll see your scores, your biggest leak, and what it&apos;s costing you — all before we ever talk.
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <Link
              to="/hidden-profit/quiz"
              onClick={() => handleStart('final_cta')}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-4 text-sm font-bold text-[#03131b] transition hover:bg-[#bfe8ff] sm:text-base"
            >
              Start My Free Assessment <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={bookingHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-full border border-[#21424f] px-8 py-4 text-sm font-medium text-[#9fc5d6] transition hover:border-[#69d4ff] hover:text-white"
            >
              Book a Call Instead
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}