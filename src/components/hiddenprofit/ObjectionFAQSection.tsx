import { useState } from 'react';
import { trackFaqExpanded, trackObjectionViewed } from '../../lib/funnelAnalytics';

interface FaqItem {
  q: string;
  a: string;
  isObjection?: boolean;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    q: 'Is this just another "AI agency" pitch?',
    a: 'No. We don\'t sell AI consulting or generic chatbots. We find specific revenue leaks in your business — missed calls, unfollowed estimates, unreactivated customers — show you exactly how much each one is costing you, and then fix them with targeted systems. The AI is a tool, not the product. The product is recovered revenue.',
    isObjection: true,
  },
  {
    q: 'How much does this cost?',
    a: 'The Hidden Profit Assessment is free. If we find recoverable revenue and you want us to fix it, engagements start at $3,500 for a Revenue Leak Fix Sprint. Ongoing partnerships range from $1,250/mo for AI receptionist to custom retainers. You see the dollar opportunity before you pay anything.',
    isObjection: true,
  },
  {
    q: 'How fast will I see results?',
    a: 'Most owners see early wins in 30–60 days from Cash-Boost or AI Reception missions. Exit-readiness and data-room gains compound over 3–12 months. The assessment itself takes 3 minutes and shows your biggest leak immediately.',
    isObjection: true,
  },
  {
    q: 'I already have a CRM / answering service / dispatch software. Do I need this?',
    a: 'Most owners we work with already have tools. The problem isn\'t usually the tool — it\'s that the tools aren\'t connected, followed up on, or used to their full capability. The assessment will show you exactly where the gaps are between what you have and what\'s actually producing revenue.',
    isObjection: true,
  },
  {
    q: 'I\'m not planning to sell. Is this still useful?',
    a: 'Yes. The same systems that make a business sellable — clean financials, documented SOPs, reduced owner dependence, reliable customer capture — also reduce daily chaos and increase profit. Most owners want more freedom and profit first, and exit-readiness is a natural byproduct.',
    isObjection: true,
  },
  {
    q: 'What exactly is the Hidden Profit Assessment?',
    a: 'A 12-question diagnostic that scores your business across five categories: Hidden Profit, Speed-to-customer, Owner Dependency, Systems & Documentation, and Exit Readiness. It identifies your primary revenue leak, estimates the dollar impact, and recommends your top priority missions — all in under 3 minutes.',
  },
  {
    q: 'Who is this for?',
    a: 'Owners of local service businesses — HVAC, plumbing, electrical, roofing, landscaping, concrete, and similar trades — doing $500K to $10M+ in revenue who are profitable but still too owner-dependent, or leaking revenue through operational gaps.',
  },
  {
    q: 'Do I need to be technical?',
    a: 'No. The systems are plain-English and guided. If you can manage texts, emails, and a calendar, you can run missions successfully. We handle the technical setup.',
  },
  {
    q: 'Can I start with just one mission?',
    a: 'Yes. Most owners start with a single mission — usually Cash-Boost or AI Reception — prove the ROI, then activate the next mission once operations are ready.',
  },
  {
    q: 'Does this replace my CPA, lawyer, or broker?',
    a: 'No. It makes their job easier by organizing your numbers, documentation, and operating story. We recover revenue and build systems; your CPA and lawyer handle tax, legal, and transaction execution.',
  },
  {
    q: 'Is outreach compliant?',
    a: 'The workflows are designed to support compliant outreach patterns and opt-out handling. You still need to follow local laws and only contact people you are allowed to contact.',
  },
  {
    q: 'What happens if I don\'t book a call?',
    a: 'Nothing. The assessment is free, and your results are yours to keep. You can take the report to any consultant, implement the recommendations yourself, or come back when you\'re ready. We don\'t gate the information behind a sales call.',
  },
];

export function ObjectionFAQSection() {
  const [openIndex, setOpenIndex] = useState<number>(-1);

  const handleToggle = (idx: number, item: FaqItem) => {
    if (openIndex !== idx) {
      trackFaqExpanded(idx, item.q);
      if (item.isObjection) {
        trackObjectionViewed(item.q);
      }
    }
    setOpenIndex(openIndex === idx ? -1 : idx);
  };

  const objections = FAQ_ITEMS.filter((i) => i.isObjection);
  const general = FAQ_ITEMS.filter((i) => !i.isObjection);

  return (
    <section className="mx-auto max-w-4xl px-6 py-16 md:py-24">
      <div className="text-center">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-[#69d4ff]">Common Questions &amp; Objections</p>
        <h2 className="text-3xl font-bold text-white md:text-4xl" style={{ fontWeight: 600 }}>
          You probably have questions. Here are honest answers.
        </h2>
      </div>

      {/* Objections */}
      {objections.length > 0 && (
        <div className="mt-10">
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wide text-[#a5c2cf]">Straight Talk</h3>
          <div className="divide-y divide-[#1b3642] rounded-2xl border border-[#17313d] bg-[#050d12]">
            {objections.map((item) => {
              const realIdx = FAQ_ITEMS.indexOf(item);
              const isOpen = openIndex === realIdx;
              return (
                <div key={item.q}>
                  <button
                    onClick={() => handleToggle(realIdx, item)}
                    className="flex w-full items-center justify-between px-5 py-4 text-left text-sm font-medium text-white transition hover:bg-[#07131a] focus:outline-none focus:ring-2 focus:ring-[#69d4ff] focus:ring-inset"
                    aria-expanded={isOpen}
                  >
                    <span>{item.q}</span>
                    <span className="ml-4 flex-shrink-0 text-[#7edaff]">{isOpen ? '−' : '+'}</span>
                  </button>
                  {isOpen && (
                    <p className="px-5 pb-5 text-sm leading-relaxed text-[#9dbbc8]">{item.a}</p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* General FAQ */}
      <div className="mt-8">
        <h3 className="mb-4 text-sm font-semibold uppercase tracking-wide text-[#a5c2cf]">General Questions</h3>
        <div className="divide-y divide-[#1b3642] rounded-2xl border border-[#17313d] bg-[#050d12]">
          {general.map((item) => {
            const realIdx = FAQ_ITEMS.indexOf(item);
            const isOpen = openIndex === realIdx;
            return (
              <div key={item.q}>
                <button
                  onClick={() => handleToggle(realIdx, item)}
                  className="flex w-full items-center justify-between px-5 py-4 text-left text-sm font-medium text-white transition hover:bg-[#07131a] focus:outline-none focus:ring-2 focus:ring-[#69d4ff] focus:ring-inset"
                  aria-expanded={isOpen}
                >
                  <span>{item.q}</span>
                  <span className="ml-4 flex-shrink-0 text-[#7edaff]">{isOpen ? '−' : '+'}</span>
                </button>
                {isOpen && (
                  <p className="px-5 pb-5 text-sm leading-relaxed text-[#9dbbc8]">{item.a}</p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}