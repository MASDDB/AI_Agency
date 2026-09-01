import { useEffect, useRef } from 'react';
import { trackNinetyDaySectionViewed } from '../../lib/funnelAnalytics';

interface TimelinePhase {
  phase: string;
  title: string;
  description: string;
  outcomes: string[];
}

const PHASES: TimelinePhase[] = [
  {
    phase: 'Days 1–30',
    title: 'Find the Leaks',
    description: 'Run the Hidden Profit Assessment, identify your primary leak, and launch your first mission — usually Cash-Boost or AI Reception.',
    outcomes: [
      'Hidden Profit + Exit Readiness scores documented',
      'Primary revenue leak quantified in dollars',
      'First mission activated with measurable targets',
    ],
  },
  {
    phase: 'Days 31–60',
    title: 'Fix the Leaks',
    description: 'Your first mission is producing results. We add the second mission based on your scores — typically follow-up automation or data room preparation.',
    outcomes: [
      'Reactivation campaign or AI receptionist live',
      'Follow-up sequences running on every new estimate',
      'Weekly KPI dashboard showing booked jobs and recovered revenue',
    ],
  },
  {
    phase: 'Days 61–90',
    title: 'Compound the Gains',
    description: 'Systems are running. We measure the dollar impact, document what\'s working, and plan the next quarter — whether that\'s hardening, data room, or scaling.',
    outcomes: [
      'Documented EBITDA improvement from leak fixes',
      'SOPs and documentation updated for transferability',
      '90-day review and next-quarter mission plan',
    ],
  },
];

export function NinetyDaySection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackedRef = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !trackedRef.current) {
          trackedRef.current = true;
          trackNinetyDaySectionViewed();
        }
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="mx-auto max-w-4xl px-6 py-16 md:py-24">
      <div className="text-center">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-[#69d4ff]">The 90-Day Transformation</p>
        <h2 className="text-3xl font-bold text-white md:text-4xl" style={{ fontFamily: "'Cormorant Garamond', 'Times New Roman', serif" }}>
          From Leaking to Profitable in 90 Days
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-sm text-[#a5c2cf] md:text-base">
          You don&apos;t need a 12-month transformation. You need to find the biggest leak, fix it fast, and compound from there.
          Here&apos;s what the first 90 days look like.
        </p>
      </div>

      <div className="mt-12 space-y-6">
        {PHASES.map((phase, idx) => (
          <div key={phase.phase} className="relative rounded-2xl border border-[#193341] bg-[#050f15] p-6 shadow-sm">
            {/* Timeline connector */}
            {idx < PHASES.length - 1 && (
              <div className="absolute left-8 top-full h-6 w-0.5 bg-[#0f4f6b]" aria-hidden="true" />
            )}

            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#69d4ff] to-[#032636] font-bold text-white">
                {idx + 1}
              </div>
              <div className="flex-1">
                <p className="text-xs font-semibold uppercase tracking-wide text-[#69d4ff]">{phase.phase}</p>
                <h3 className="mt-1 text-xl font-bold text-white">{phase.title}</h3>
                <p className="mt-2 text-sm text-[#a5c2cf]">{phase.description}</p>
                <ul className="mt-4 space-y-2">
                  {phase.outcomes.map((outcome) => (
                    <li key={outcome} className="flex items-start gap-2 text-sm text-[#d2ecf6]">
                      <span className="mt-0.5 text-[#4ade80]">✓</span>
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}