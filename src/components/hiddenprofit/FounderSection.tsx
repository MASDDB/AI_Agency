import { useEffect, useRef } from 'react';
import { trackFounderSectionScrolled } from '../../lib/funnelAnalytics';

export function FounderSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackedRef = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !trackedRef.current) {
          trackedRef.current = true;
          trackFounderSectionScrolled();
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="border-y border-[#0e1f28] bg-[#040b10]">
      <div className="mx-auto max-w-4xl px-6 py-16 md:py-24">
        <div className="grid gap-10 md:grid-cols-[200px_1fr] md:gap-12">
          {/* Portrait placeholder */}
          <div className="flex flex-col items-center">
            <div className="h-32 w-32 rounded-full border-2 border-[#0f4f6b] bg-[#032636] flex items-center justify-center">
              <span className="text-4xl font-bold text-[#69d4ff]">DB</span>
            </div>
            <p className="mt-4 text-center text-sm font-semibold text-white">Derrick Barnett</p>
            <p className="text-center text-xs text-[#7a9caa]">Founder, Lillian Management LLC</p>
          </div>

          {/* Story */}
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-[#69d4ff]">Why this exists</p>
            <h2 className="mb-6 text-3xl font-bold text-white md:text-4xl" style={{ fontFamily: "'Cormorant Garamond', 'Times New Roman', serif" }}>
              I help service business owners find the profit they can&apos;t see.
            </h2>
            <div className="space-y-4 text-sm leading-relaxed text-[#a5c2cf] md:text-base">
              <p>
                I started Lillian Management because I watched too many profitable service businesses — HVAC companies,
                plumbers, electricians — work themselves into the ground while leaving real money on the table.
              </p>
              <p>
                The problems are almost always the same: missed calls that go to voicemail, estimates that never get
                followed up on, past customers who are never contacted again, and financials that are too messy to
                show a buyer.
              </p>
              <p>
                I don&apos;t sell &quot;AI consulting.&quot; I find the specific places your business is leaking profit,
                show you exactly how much it&apos;s costing you, and then fix it — one mission at a time. Most owners
                are sitting on $50K–$250K in recoverable revenue they can&apos;t see because it&apos;s spread across a
                dozen small leaks.
              </p>
              <p>
                If you own a service business and want to know what&apos;s actually leaking, the Hidden Profit
                Assessment takes 3 minutes. You&apos;ll see your score, your biggest leak, and what it&apos;s costing
                you — all before we ever talk.
              </p>
            </div>

            {/* Trust badges */}
            <div className="mt-8 flex flex-wrap gap-4">
              {['No long-term contracts', 'Cancel anytime', 'Real systems, not software demos'].map((badge) => (
                <div key={badge} className="inline-flex items-center gap-2 rounded-full border border-[#21424f] bg-[#022e41] px-4 py-2 text-xs font-medium text-[#a5c2cf]">
                  <span className="text-[#4ade80]">●</span>
                  {badge}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}