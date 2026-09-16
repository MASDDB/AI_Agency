import { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Clock, Database, FileCheck, Phone, TrendingUp, Zap } from 'lucide-react';
import { trackFunnelPageView, trackFunnelStart } from '../lib/funnelAnalytics';
import { captureUtmParams } from '../lib/utmUtils';
import RouteMetadata from '../components/RouteMetadata';

const RESULT_BENEFITS = [
  'The part of the business that deserves a closer look',
  'The questions you should be asking inside the company',
  'A practical first move',
  'An estimated opportunity when your answers provide enough information',
];

const FOCUS_AREAS = [
  {
    icon: Phone,
    title: 'When Calls Come In at the Wrong Time',
    body: 'The phone rings while the office is helping another customer, after hours, or during the busy part of the season. What happens next? Is someone responsible for following up, or does the opportunity disappear?',
  },
  {
    icon: FileCheck,
    title: 'When Estimates Go Quiet',
    body: 'A customer asks for an estimate. The estimate is sent. Then nothing happens. Some customers were never going to buy. Some simply needed a second conversation. The Check-Up helps you see whether those estimates are being managed or merely stored.',
  },
  {
    icon: Database,
    title: 'When Past Customers Are Forgotten',
    body: 'You already earned their trust once. If a customer has not heard from you in a year, they are more likely to call the next company they find when the system fails.',
  },
  {
    icon: TrendingUp,
    title: 'When Everything Still Runs Through the Owner',
    body: 'If you disappeared for a month, what would slow down? What would stop? What would the team not know how to handle? That affects how easy the business is to run, grow, and eventually hand off.',
  },
];

const STEPS = [
  {
    num: '1',
    icon: Zap,
    title: 'Take the Check-Up',
    body: 'Answer focused questions about calls, follow-up, estimates, past customers, systems, and owner dependence.',
  },
  {
    num: '2',
    icon: TrendingUp,
    title: 'See Your Result',
    body: 'Receive one priority area and one recommended first move based on the answers you provide.',
  },
  {
    num: '3',
    icon: Phone,
    title: 'Review the Numbers',
    body: 'If you choose to continue, we discuss the assumptions, your actual operating data, and whether the opportunity is large enough to pursue.',
  },
  {
    num: '4',
    icon: CheckCircle2,
    title: 'Fix the First Priority',
    body: 'If the numbers justify it, we establish a baseline and recommend the smallest sensible intervention.',
  },
];

const FAQS = [
  {
    q: 'What will I get at the end?',
    a: 'A clear starting point based on your answers. You will see the part of the business that appears most worth investigating and the next question to ask.',
  },
  {
    q: 'Will this tell me exactly how much money I am losing?',
    a: 'No. It may show an estimated opportunity when enough information is available, but a real answer requires your operating data and a baseline.',
  },
  {
    q: 'Do I need new software?',
    a: 'Maybe. Maybe not. The first step is understanding the operating problem. The tool comes after the diagnosis, if it is needed.',
  },
  {
    q: 'What if I only want to fix one thing?',
    a: 'That is the right place to start.',
  },
  {
    q: 'What if I am not trying to sell my business?',
    a: 'You do not need to be. A business that depends less on the owner is easier to operate now, whether you keep it, grow it, or eventually transfer it.',
  },
];

const checkUpSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Hidden Profit Check-Up for Chicagoland HVAC Owners',
  description: 'A free Check-Up that helps Chicagoland HVAC owners identify the part of their business most worth investigating before buying more leads.',
  provider: { '@type': 'Organization', name: 'Lillian Management LLC', url: 'https://lillianmgmt.com/' },
  areaServed: { '@type': 'AdministrativeArea', name: 'Chicagoland, Illinois' },
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD', description: 'Free Hidden Profit Check-Up during early access' },
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map(({ q, a }) => ({
    '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a },
  })),
};

export default function HiddenProfitLanding() {
  useEffect(() => {
    captureUtmParams();
    trackFunnelPageView('hidden_profit_landing');
  }, []);

  const assessmentLink = (location: string, className: string, label: string) => (
    <Link
      to="/hidden-profit/quiz"
      onClick={() => trackFunnelStart(location)}
      className={className}
    >
      {label} <ArrowRight className="h-4 w-4" />
    </Link>
  );

  return (
    <div className="bg-[#03070a] text-[#ebf4f8]">
      <Helmet>
        <title>Hidden Profit Check-Up for Chicagoland HVAC Owners | Lillian Management</title>
        <meta name="description" content="Take the free Hidden Profit Check-Up to identify where missed calls, follow-up, open estimates, past customers, or owner dependence may deserve a closer look." />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://lillianmgmt.com/hidden-profit" />
        <meta property="og:title" content="Hidden Profit Check-Up for Chicagoland HVAC Owners | Lillian Management" />
        <meta property="og:description" content="Before you buy more leads, find out what happens to the ones you already have." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://lillianmgmt.com/hidden-profit" />
        <meta name="twitter:card" content="summary" />
        <script type="application/ld+json">{JSON.stringify(checkUpSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      </Helmet>
      <RouteMetadata
        title="Hidden Profit Check-Up for Chicagoland HVAC Owners | Lillian Management"
        description="Take the free Hidden Profit Check-Up to identify where missed calls, follow-up, open estimates, past customers, or owner dependence may deserve a closer look."
        robots="index, follow"
        canonical="https://lillianmgmt.com/hidden-profit"
        ogTitle="Hidden Profit Check-Up for Chicagoland HVAC Owners | Lillian Management"
        ogDescription="Before you buy more leads, find out what happens to the ones you already have."
        ogUrl="https://lillianmgmt.com/hidden-profit"
        jsonLd={[checkUpSchema, faqSchema]}
      />
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(105,212,255,0.15),_transparent_40%),radial-gradient(circle_at_bottom_right,_rgba(3,38,54,0.6),_transparent_35%)]" />
        <div className="relative mx-auto max-w-4xl px-6 pb-16 pt-20 text-center md:pb-24 md:pt-28">
          <div className="mx-auto mb-6 inline-flex rounded-full border border-[#0f4f6b] bg-[#022e41] px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#69d4ff]">
            For HVAC Owners
          </div>
          <h1 className="mx-auto max-w-3xl text-4xl leading-tight text-white md:text-6xl" style={{ fontFamily: "'Cormorant Garamond', 'Times New Roman', serif" }}>
            Before You Buy More Leads, Find Out What Happens to the Ones You Already Have.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-sm leading-relaxed text-[#a5c2cf] md:text-lg">
            Missed calls. Estimates that go quiet. Past customers nobody has contacted in years. Take the Hidden Profit Check-Up to see where your HVAC business may be leaving money and time on the table.
          </p>
          <div className="mt-8 flex justify-center">
            {assessmentLink('landing_hero', 'inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#69d4ff] to-[#032636] px-7 py-3.5 text-sm font-semibold text-white transition hover:opacity-90 sm:text-base', 'Start the Hidden Profit Check-Up')}
          </div>
          <p className="mt-4 text-xs text-[#7a9caa]">Free during early access. Takes a few minutes. No credit card.</p>
        </div>
      </section>

      <section className="border-y border-[#0e1f28] bg-[#040b10]">
        <div className="mx-auto max-w-4xl px-6 py-16 md:py-20">
          <div className="text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-[#69d4ff]">The Question Worth Asking</p>
            <h2 className="mx-auto max-w-2xl text-3xl font-bold text-white md:text-4xl">Are You Getting Full Value From the Demand You Already Have?</h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm text-[#a5c2cf] md:text-base">
              Most HVAC owners do not need more dashboards or another list of marketing ideas. They need clear answers to practical questions.
            </p>
          </div>
          <ul className="mx-auto mt-10 max-w-3xl space-y-3">
            {[
              'What happens when the office is busy and a customer calls?',
              'How quickly does someone follow up with a new lead?',
              'What happens to an estimate that does not close right away?',
              'When did you last contact past customers who already know your company?',
              'What would break if you stepped away from the business for 30 days?',
            ].map((question) => (
              <li key={question} className="flex items-start gap-3 rounded-xl border border-[#193341] bg-[#050f15] p-4 text-sm text-[#d2ecf6]">
                <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#69d4ff]" />
                {question}
              </li>
            ))}
          </ul>
          <p className="mx-auto mt-8 max-w-2xl text-center text-sm text-[#a5c2cf]">Those answers reveal where hidden profits may be sitting.</p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-16 md:py-20">
        <div className="text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-[#69d4ff]">The Hidden Profit Check-Up</p>
          <h2 className="text-3xl font-bold text-white md:text-4xl" style={{ fontFamily: "'Cormorant Garamond', 'Times New Roman', serif" }}>
            Start With the Problem That Matters Most Right Now.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-[#a5c2cf] md:text-base">Choose the path that fits what you are trying to solve.</p>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          <article className="rounded-2xl border border-[#0b4d66] bg-[#032636] p-6">
            <h3 className="text-xl font-bold text-white">Recover Hidden Profits</h3>
            <p className="mt-3 text-sm leading-relaxed text-[#d2ecf6]">For owners who want to look at missed calls, response time, open estimates, and past customers.</p>
          </article>
          <article className="rounded-2xl border border-[#193341] bg-[#050f15] p-6">
            <h3 className="text-xl font-bold text-white">Build More Business Freedom</h3>
            <p className="mt-3 text-sm leading-relaxed text-[#d2ecf6]">For owners who want the company to rely less on them and run more cleanly without them in the middle of everything.</p>
          </article>
        </div>
        <p className="mx-auto mt-8 max-w-2xl text-center text-sm text-[#a5c2cf]">Answer a focused set of questions. At the end, you will see the area most worth looking at first.</p>
      </section>

      <section className="border-y border-[#0e1f28] bg-[#040b10]">
        <div className="mx-auto max-w-4xl px-6 py-16 md:py-20">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-white md:text-4xl">You Will Leave With a Clear Place to Start.</h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm text-[#a5c2cf] md:text-base">Your result shows:</p>
          </div>
          <div className="mx-auto mt-8 max-w-2xl rounded-2xl border border-[#0b4d66] bg-[#032636] p-6 sm:p-8">
            <ul className="space-y-3">
              {RESULT_BENEFITS.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-[#d2ecf6]">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#4ade80]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <p className="mx-auto mt-6 max-w-2xl text-center text-sm text-[#a5c2cf]">Any dollar figure is an estimate based on the answers you provide. It is not a promise. The point is to decide whether the opportunity is worth investigating.</p>
          <div className="mt-8 text-center">
            {assessmentLink('landing_results_section', 'inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-[#03131b] transition hover:bg-[#bfe8ff] sm:text-base', 'Start the Hidden Profit Check-Up')}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-16 md:py-20">
        <div className="text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-[#69d4ff]">Four Places Hidden Profits Usually Show Up</p>
          <h2 className="text-3xl font-bold text-white md:text-4xl">Where Is the Business Losing Momentum?</h2>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {FOCUS_AREAS.map((area) => {
            const Icon = area.icon;
            return (
              <article key={area.title} className="rounded-2xl border border-[#193341] bg-[#050f15] p-6 transition hover:border-[#0f4f6b]">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#022e41]">
                  <Icon className="h-5 w-5 text-[#69d4ff]" />
                </div>
                <h3 className="mt-5 text-lg font-bold text-white">{area.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#a5c2cf]">{area.body}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="border-y border-[#0e1f28] bg-[#040b10]">
        <div className="mx-auto max-w-4xl px-6 py-16 md:py-20">
          <div className="text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-[#69d4ff]">How Lillian Management Works</p>
            <h2 className="text-3xl font-bold text-white md:text-4xl">We Start Small.</h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm text-[#a5c2cf] md:text-base">We find the first problem worth fixing. We establish what is happening today. Then we decide whether a focused Recovery Sprint makes sense.</p>
          </div>
          <div className="mx-auto mt-10 max-w-2xl space-y-4">
            {STEPS.map((step) => {
              const StepIcon = step.icon;
              return (
                <div key={step.num} className="flex gap-4 rounded-xl border border-[#1a3442] bg-[#07131a] p-5">
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#69d4ff] to-[#032636]">
                    <StepIcon className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-[#69d4ff]">Step {step.num}</p>
                    <h3 className="mt-1 text-lg font-semibold text-white">{step.title}</h3>
                    <p className="mt-1 text-sm text-[#9ab8c6]">{step.body}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-16 md:py-20">
        <div className="text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-[#69d4ff]">About Lillian Management</p>
          <h2 className="text-3xl font-bold text-white md:text-4xl" style={{ fontFamily: "'Cormorant Garamond', 'Times New Roman', serif" }}>
            Make the Business Pay Better Today and Depend Less on You Tomorrow.
          </h2>
          <p className="mx-auto mt-5 max-w-3xl text-sm leading-relaxed text-[#a5c2cf] md:text-base">Lillian Management helps HVAC owners get more value from the business they have already built. That can mean recovering missed opportunities today. It can also mean putting better systems in place so the business depends less on the owner tomorrow.</p>
          <p className="mx-auto mt-4 max-w-3xl text-sm leading-relaxed text-[#a5c2cf] md:text-base">The work starts with one honest question: where is the business losing momentum, customers, or time that it has already paid to create?</p>
        </div>
      </section>

      <section className="border-y border-[#0e1f28] bg-[#040b10]">
        <div className="mx-auto max-w-4xl px-6 py-16 md:py-20">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-white md:text-4xl">Questions Owners Usually Ask</h2>
          </div>
          <div className="mx-auto mt-10 max-w-3xl space-y-4">
            {FAQS.map((faq) => (
              <article key={faq.q} className="rounded-xl border border-[#193341] bg-[#050f15] p-5">
                <h3 className="text-base font-semibold text-white">{faq.q}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#a5c2cf]">{faq.a}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-r from-[#022736] via-[#05384b] to-[#012733]">
        <div className="mx-auto max-w-4xl px-6 py-16 text-center md:py-20">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#0f4f6b] bg-[#022e41] px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-[#69d4ff]">
            <Clock className="h-3 w-3" /> Focused Business Check-Up
          </div>
          <h2 className="mt-4 text-3xl text-white md:text-4xl" style={{ fontFamily: "'Cormorant Garamond', 'Times New Roman', serif" }}>
            You Do Not Need Another Big Plan.
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-[#a5c2cf] md:text-base">You need to know where to look first.</p>
          <div className="mt-8 flex justify-center">
            {assessmentLink('final_cta', 'inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-4 text-sm font-bold text-[#03131b] transition hover:bg-[#bfe8ff] sm:text-base', 'Start the Hidden Profit Check-Up')}
          </div>
        </div>
      </section>
    </div>
  );
}
