import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  Database,
  FileCheck,
  Gauge,
  Phone,
  Search,
  TrendingUp,
  XCircle,
} from 'lucide-react';
import RouteMetadata from '../components/RouteMetadata';
import HiddenProfitEstimator from '../components/HiddenProfitEstimator';

// ── Four approved growth packages (single source: src/config/packages.ts) ──
import { PACKAGES, formatPrice } from '../config/packages';

const Home: React.FC = () => {
  // The two things that are actually built and running. Nothing aspirational.
  const pillars = [
    {
      icon: Gauge,
      title: 'Fast Response System',
      description:
        'We instrument your intake so you can see exactly how long a new customer waits, where requests stall, and who owns the follow-up. You cannot recover what you cannot see.',
      features: [
        'Response time measured on every new request',
        'Intake funnel instrumented end to end',
        'Missed and abandoned requests made visible',
        'A baseline you can actually improve against',
      ],
    },
    {
      icon: Database,
      title: 'Database Reactivation',
      description:
        'The requests you already paid for and never closed are still sitting in your CRM. We run the campaign that reconnects with them and surfaces the jobs that were already there.',
      features: [
        'Campaign built from your own past requests',
        'SMS and email outreach, tracked',
        'Cold contacts re-engaged on a schedule',
        'Reporting you can verify line by line',
      ],
    },
  ];

  const hiddenProfits = [
    {
      icon: Phone,
      title: 'Requests that arrive at the wrong moment',
      insight:
        'The phone rings while the office is with another customer, after hours, or in the middle of the season. If nobody owns the follow-up, the request simply disappears.',
    },
    {
      icon: FileCheck,
      title: 'Estimates that go quiet',
      insight:
        'Some customers were never going to buy. Others needed one more conversation. The difference between the two is whether those estimates are managed or just stored.',
    },
    {
      icon: Search,
      title: 'No view of what is slipping',
      insight:
        'If you cannot see where a request stops moving, you cannot fix it. Most owners are guessing at their own funnel while paying for more traffic on top of it.',
    },
  ];

  const steps = [
    {
      title: 'Take the Check-Up',
      body: 'Answer focused questions about calls, follow-up, estimates, past customers and owner dependence.',
      icon: Search,
    },
    {
      title: 'See your result',
      body: 'One priority area and one recommended first move, based on the answers you gave.',
      icon: Gauge,
    },
    {
      title: 'Review the numbers',
      body: 'We open the assumptions and your operating data, and decide together whether the opportunity is worth pursuing.',
      icon: TrendingUp,
    },
    {
      title: 'Recover and verify',
      body: 'We establish a baseline, run the smallest sensible intervention, and measure what actually came back.',
      icon: CheckCircle2,
    },
  ];

  const notDoing = [
    'We do not sell you more advertising before your own customer requests are handled properly.',
    'We do not promise a fixed dollar figure before we have seen your data.',
    'We do not hand over scoreboards you will not open.',
    'We do not publish testimonials or case studies we cannot prove.',
  ];

  const homeSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Hidden Profit Check-Up for Chicagoland HVAC Owners | Lillian Management',
    description:
      'A free Check-Up that helps Chicagoland HVAC owners identify the part of their business most worth investigating before spending more on advertising.',
    url: 'https://lillianmgmt.com/',
    breadcrumb: {
      '@type': 'BreadcrumbList',
      itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: 'https://lillianmgmt.com/' }],
    },
  };

  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Lillian Management LLC',
    url: 'https://lillianmgmt.com/',
    telephone: '+1-888-725-8040',
    email: 'support@lillianmgmt.com',
    areaServed: { '@type': 'AdministrativeArea', name: 'Chicagoland, Illinois' },
    description:
      'Lillian Management helps Chicagoland HVAC owners identify hidden profits and reduce owner dependence.',
  };

  return (
    <div className="bg-page pb-24 text-ink md:pb-0">
      <Helmet>
        <title>Hidden Profit Check-Up for Chicagoland HVAC Owners | Lillian Management</title>
        <meta
          name="description"
          content="Lillian Management helps Chicagoland HVAC owners identify hidden profits in missed calls, follow-up, open estimates, past customers, and owner dependence."
        />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://lillianmgmt.com/" />
        <meta
          property="og:title"
          content="Hidden Profit Check-Up for Chicagoland HVAC Owners | Lillian Management"
        />
        <meta
          property="og:description"
          content="Find the part of your HVAC business most worth investigating before you spend more on advertising."
        />
        <meta property="og:url" content="https://lillianmgmt.com/" />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary" />
        <script type="application/ld+json">{JSON.stringify(homeSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(organizationSchema)}</script>
      </Helmet>
      <RouteMetadata
        title="Hidden Profit Check-Up for Chicagoland HVAC Owners | Lillian Management"
        description="Lillian Management helps Chicagoland HVAC owners identify hidden profits in missed calls, follow-up, open estimates, past customers, and owner dependence."
        robots="index, follow"
        canonical="https://lillianmgmt.com/"
        ogTitle="Hidden Profit Check-Up for Chicagoland HVAC Owners | Lillian Management"
        ogDescription="Find the part of your HVAC business most worth investigating before you spend more on advertising."
        ogUrl="https://lillianmgmt.com/"
        jsonLd={[homeSchema, organizationSchema]}
      />

      {/* ── Hero ───────────────────────────────────────────────────────────── */}
      <section id="hero" className="relative overflow-hidden border-b border-line">
        <div className="aurora" aria-hidden="true" />
        <div className="grid-veil grid-veil-drift" aria-hidden="true" />

        <div className="relative mx-auto max-w-shell px-4 pb-20 pt-14 sm:px-6 lg:grid lg:grid-cols-[1.04fr_0.96fr] lg:items-center lg:gap-16 lg:px-8 lg:pb-28 lg:pt-24">
          <div>
            <h1 className="display-1 max-w-[24ch] animate-fade-up text-ink">
              Get Found. Get Trusted. Get Booked. Get Paid.
            </h1>

            <p className="lede mt-6 animate-fade-up [animation-delay:120ms]">
              Discover hidden revenue opportunities, eliminate costly inefficiencies, and build a more
              profitable business that can eventually operate without you. Lillian Management helps
              contractors and local service owners recover the demand they already paid for — and prove it
              with numbers they can check.
            </p>

            <div className="mt-9 flex animate-fade-up flex-col gap-3 [animation-delay:220ms] sm:flex-row">
              <Link to="/hidden-profit" className="btn btn-primary btn-sheen btn-lg whitespace-nowrap px-6 text-accent-ink">
                Discover Your Hidden Profits
                <ArrowRight className="h-5 w-5" />
              </Link>
              <Link to="/book-demo" className="btn btn-secondary btn-lg whitespace-nowrap px-5">
                <Calendar className="h-5 w-5" />
                Retire Rich. Leave Clean.
              </Link>
            </div>

            <p className="mt-6 flex animate-fade-up items-center gap-3 text-sm text-ink-faint [animation-delay:320ms]">
              <span className="pulse-dot" aria-hidden="true" />
              Free during early access · Takes a few minutes · No credit card
            </p>
          </div>

          <div className="mt-14 animate-fade-up [animation-delay:260ms] lg:mt-0">
            <HiddenProfitEstimator />
          </div>
        </div>
      </section>

      {/* ── Where the money hides ──────────────────────────────────────────── */}
      <section id="where-money-hides" className="border-b border-line bg-surface">
        <div className="mx-auto max-w-shell px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <div>
              <h2 className="display-2 reveal max-w-[18ch] text-ink">
                Most contractors do not need more advertising.
              </h2>
              <p className="lede reveal mt-5">
                They need to stop losing the ones they already have. Here is where the money usually goes
                missing.
              </p>
            </div>

            <div className="reveal-child space-y-2">
              {hiddenProfits.map((item) => {
                const Icon = item.icon;
                return (
                  <article
                    key={item.title}
                    className="edge-lit group flex gap-5 rounded-xl border border-line/60 bg-page p-5 transition-colors duration-500 hover:border-accent/40 sm:p-6"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-line bg-raise text-accent transition-transform duration-500 ease-smooth group-hover:-translate-y-0.5">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="display-3 text-ink">{item.title}</h3>
                      <p className="mt-2 text-[0.975rem] leading-relaxed text-ink-soft">{item.insight}</p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ── What we actually do ────────────────────────────────────────────── */}
      <section id="the-work" className="border-b border-line">
        <div className="mx-auto max-w-shell px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
          <h2 className="display-2 reveal max-w-[22ch] text-ink">Two things, both of them running today.</h2>
          <p className="lede reveal mt-5">
            No bloated platform, no twelve-month transformation. We fix the part of the business that is
            measurably losing money, then decide what is worth doing next.
          </p>

          <div className="mt-12 grid gap-6 lg:grid-cols-[1.18fr_0.82fr]">
            {pillars.map((pillar, index) => {
              const Icon = pillar.icon;
              const isPrimary = index === 0;
              return (
                <article
                  key={pillar.title}
                  className={`card card-lift flex flex-col p-6 sm:p-8 ${isPrimary ? '' : 'bg-raise'}`}
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-line bg-page text-accent">
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className={`mt-6 ${isPrimary ? 'display-2' : 'display-3'} text-ink`}>{pillar.title}</h3>
                  <p className="mt-4 text-[0.975rem] leading-relaxed text-ink-soft">{pillar.description}</p>
                  <ul className="mt-6 space-y-3 border-t border-line pt-6">
                    {pillar.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3 text-sm text-ink">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8">
                    <Link to="/book-demo" className="link-sweep text-sm">
                      See how this works
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── How the work goes ──────────────────────────────────────────────── */}
      <section id="how-it-works" className="border-b border-line bg-surface">
        <div className="mx-auto max-w-shell px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
          <div className="max-w-2xl">
            <h2 className="display-2 reveal text-ink">We start small, on purpose.</h2>
            <p className="lede reveal mt-5">
              Find the first problem worth fixing, establish what is actually happening today, then prove the
              recovery before anyone commits to more.
            </p>
          </div>

          <div className="relative mt-14">
            {/* The track draws itself as the section scrolls into view. */}
            <div className="pointer-events-none absolute left-0 right-0 top-[1.375rem] hidden h-px bg-line lg:block">
              <div className="track-fill h-px w-full origin-left bg-accent" />
            </div>

            <ol className="grid gap-10 lg:grid-cols-4 lg:gap-8">
              {steps.map((step) => {
                const Icon = step.icon;
                return (
                  <li key={step.title} className="relative flex gap-5 lg:block">
                    <span className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line bg-page text-accent shadow-card">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div className="lg:mt-6">
                      <h3 className="display-3 text-ink">{step.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-ink-soft">{step.body}</p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </section>

      {/* ── Four outcomes ─────────────────────────────────────────────────── */}
      <section id="four-outcomes" className="border-b border-line bg-surface">
        <div className="mx-auto max-w-shell px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
          <h2 className="display-2 reveal max-w-[24ch] text-ink">Four outcomes. One system for each.</h2>
          <p className="lede reveal mt-5 max-w-3xl">
            Everything we install moves one of four numbers: how many customers find you, how many trust
            you, how many become paying customers, and how much each one is worth over time.
          </p>
          <ol className="reveal-child mt-12 grid gap-6 md:grid-cols-4">
            {[
              ['Get found', 'Be the business that shows up when neighbors search.'],
              ['Get trusted', 'Reviews and reputation that make choosing you easy.'],
              ['Get booked', 'Every call answered, every inquiry followed up.'],
              ['Get paid', 'Repeat, referral and recurring revenue from customers you already have.'],
            ].map(([title, body], i) => (
              <li key={title} className="card card-lift p-6">
                <span className="text-xs font-semibold tracking-[0.2em] text-accent">{`0${i + 1}`}</span>
                <h3 className="display-3 mt-3 text-ink">{title}.</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── Four growth packages ──────────────────────────────────────────── */}
      <section id="packages" className="border-b border-line">
        <div className="mx-auto max-w-shell px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
          <div className="max-w-3xl">
            <h2 className="display-2 reveal text-ink">Four growth packages. One recommendation.</h2>
            <p className="lede reveal mt-5">
              You do not choose from a menu of twenty services. Take the Profit Detective assessment and it
              identifies which single package fits your weakest system — or the combined package if several
              systems need work at once.
            </p>
          </div>

          <div className="reveal-child mt-12 grid gap-6 lg:grid-cols-2">
            {PACKAGES.map((pkg) => (
              <article key={pkg.id} className="card card-lift flex flex-col p-6 sm:p-8">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="display-3 text-ink">{pkg.name}</h3>
                    <p className="mt-1 text-sm italic text-ink-soft">{pkg.tagline}</p>
                  </div>
                  <span className="display-3 whitespace-nowrap text-accent">
                    {formatPrice(pkg.monthlyPrice)}<span className="text-sm text-ink-faint">/mo</span>
                  </span>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-ink-soft">
                  <span className="font-semibold text-ink">Fixes:</span> {pkg.problemSolved}
                </p>
                <ul className="mt-6 space-y-2.5 border-t border-line pt-6">
                  {pkg.products.map((name) => (
                    <li key={name} className="flex items-start gap-3 text-sm text-ink">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                      {name}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="mt-12 flex flex-col gap-3 sm:flex-row">
            <Link to="/hidden-profit" className="btn btn-primary btn-sheen btn-lg whitespace-nowrap px-6 text-accent-ink">
              Find your package
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
          <p className="mt-4 text-xs text-ink-faint">
            Monthly service investment. Setup fees and usage allowances are quoted after the assessment, not
            before. No package is enrolled without your written authorization.
          </p>
        </div>
      </section>

      {/* ── What we do not do ─────────────────────────────────────────────── */}
      <section className="border-b border-line">
        <div className="mx-auto max-w-shell px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <div>
              <h2 className="display-2 reveal max-w-[16ch] text-ink">
                What we will not do to win your business.
              </h2>
              <p className="lede reveal mt-5">
                You have probably heard all of these before. We would rather be the ones who did not say them.
              </p>
            </div>
            <ul className="reveal-child grid gap-3 sm:grid-cols-2">
              {notDoing.map((item) => (
                <li
                  key={item}
                  className="flex gap-3 rounded-xl border border-line/60 bg-surface p-5 text-sm leading-relaxed text-ink-soft"
                >
                  <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-danger" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── From the blog ─────────────────────────────────────────────────── */}
      <section className="border-b border-line bg-surface">
        <div className="mx-auto max-w-shell px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="display-2 reveal text-ink">Reading for owners who do their own math.</h2>
            <Link to="/blog" className="link-sweep reveal text-sm">
              All articles
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="reveal-child mt-10 grid gap-6 md:grid-cols-3">
            <BlogCard
              to="/blog/missed-calls-cost-service-business-revenue-analysis"
              readTime="6 min read"
              title="The $50,000 problem: how missed calls quietly kill revenue"
            />
            <BlogCard
              to="/blog/database-reactivation-strategy-dead-customers-30k-monthly-revenue"
              readTime="10 min read"
              title="Database reactivation: turning dead requests into bookings"
            />
            <BlogCard
              to="/blog/ai-vs-hiring-staff-cost-analysis-service-contractors"
              readTime="8 min read"
              title="Another hire or better follow-up: the honest cost comparison"
            />
          </div>
        </div>
      </section>

      {/* ── Close ─────────────────────────────────────────────────────────── */}
      <section className="cta-band">
        <div className="relative mx-auto max-w-3xl px-4 py-20 text-center sm:px-6 lg:py-24">
          <h2 className="display-2 text-ink">You do not need another big plan.</h2>
          <p className="lede mx-auto mt-5 text-center">
            You need to know where to look first. The Profit Detective assessment takes a few minutes and
            gives you one clear place to start.
          </p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Link to="/hidden-profit" className="btn btn-primary btn-sheen btn-lg whitespace-nowrap px-6 text-accent-ink">
              Discover Your Hidden Profits
              <ArrowRight className="h-5 w-5" />
            </Link>
            <Link to="/book-demo" className="btn btn-secondary btn-lg whitespace-nowrap px-5">
              <Clock className="h-5 w-5" />
              Retire Rich. Leave Clean.
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

interface BlogCardProps {
  to: string;
  title: string;
  readTime: string;
}

const BlogCard: React.FC<BlogCardProps> = ({ to, title, readTime }) => (
  <Link to={to} className="card card-lift group flex flex-col justify-between p-6">
    <h3 className="display-3 text-ink transition-colors duration-300 group-hover:text-accent">{title}</h3>
    <span className="mt-8 inline-flex items-center gap-2 text-sm text-ink-faint">
      <Clock className="h-3.5 w-3.5" />
      {readTime}
    </span>
  </Link>
);

export default Home;
