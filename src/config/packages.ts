// ── Growth packages — single source of truth ────────────────────────────────
// Owner-approved retail prices (directive 2026-12-03). Setup fees, included
// usage, overage and contract terms are NOT yet approved — do not publish them
// anywhere until the owner signs off (see directive §8 commercial requirements).
// Every page, the recommendation engine and proposal templates must read from
// this file, never hardcode price or package contents.

export type PackageId = 'magnet' | 'insurance' | 'engine' | 'dominator';

export interface Product {
  name: string;
  category: 'organize' | 'automate' | 'grow' | 'exit';
  description: string;
}

export interface Package {
  id: PackageId;
  name: string;
  tagline: string;
  monthlyPrice: number;
  products: string[];
  deliverables: string[];
  problemSolved: string;
  recommendationRule: string;
}

export const CATEGORIES: { name: string; blurb: string; products: Product[] }[] = [
  {
    name: 'Organize',
    blurb: 'See what is actually happening before changing anything.',
    products: [
      { name: 'Profit Detective', category: 'organize', description: 'Hidden profit assessment that finds where revenue is leaking and which system needs work first.' },
      { name: 'Command Central', category: 'organize', description: 'All-in-one CRM: every customer request, follow-up and job in one place.' },
      { name: 'Business Blueprint', category: 'organize', description: 'Written SOPs so the business runs the same way without you in the room.' },
      { name: 'Profit Pulse', category: 'organize', description: 'One KPI dashboard: the numbers that move the business, on one page.' },
      { name: 'Chaos to Control', category: 'organize', description: 'Business process assessment: what is documented, what lives only in your head.' },
    ],
  },
  {
    name: 'Automate',
    blurb: 'Stop losing the customers who already called.',
    products: [
      { name: 'Never Miss 24/7', category: 'automate', description: '24/7 receptionist: every call answered, questions handled, jobs booked.' },
      { name: 'First to the Finish', category: 'automate', description: 'Speed-to-customer automation: the first reply lands in minutes, not days.' },
      { name: 'Follow-Up Fortune', category: 'automate', description: 'Follow-up automation for every new customer request until they answer or book.' },
      { name: 'FreedomFlow', category: 'automate', description: 'Workflow automation for the processes that eat your week.' },
      { name: 'Calendar Cashflow', category: 'automate', description: 'Appointment setting that keeps the schedule full.' },
      { name: 'Ring Recovery', category: 'automate', description: 'Missed-call text-back: every unanswered call gets an instant text.' },
      { name: 'Quote Comeback', category: 'automate', description: 'Unsold estimate recovery: managed follow-up on every open quote.' },
    ],
  },
  {
    name: 'Grow',
    blurb: 'Make the customers you already have worth more.',
    products: [
      { name: 'Revenue Resurrection', category: 'grow', description: 'Database reactivation: reconnect with past customers who already trust you.' },
      { name: 'Map Magnet', category: 'grow', description: 'Google Business Profile management: be the answer when neighbors search.' },
      { name: 'Reputation Rocket', category: 'grow', description: 'Review management: honest reviews requested, monitored and answered.' },
      { name: 'Demand Engine', category: 'grow', description: 'Media buying and paid advertising against measured capacity.' },
      { name: 'Referral Ripple', category: 'grow', description: 'Referral marketing from the customers who already like the work.' },
      { name: 'Digital Rainmaker', category: 'grow', description: 'Website development built to convert, not just exist.' },
      { name: 'Recurring Rewards', category: 'grow', description: 'Membership and maintenance campaigns that smooth the seasons.' },
      { name: 'Customer for Life', category: 'grow', description: 'Customer retention: repeat purchases and renewals on a system.' },
    ],
  },
  {
    name: 'Exit',
    blurb: 'Build a business someone will pay for — and retire rich, leave clean.',
    products: [
      { name: 'Legacy Readiness Score', category: 'exit', description: 'Exit readiness assessment: what a buyer would see today.' },
      { name: 'Multiple Multiplier', category: 'exit', description: 'Business valuation growth: raise what the business is worth.' },
      { name: 'BuyerReady Vault', category: 'exit', description: 'Virtual data room: everything a buyer asks for, already organized.' },
      { name: 'Founder Freedom', category: 'exit', description: 'Owner independence: decisions that stop routing through you.' },
      { name: 'Legacy Accelerator 90', category: 'exit', description: 'Implementation sprint: the 90-day push on the highest-value gap.' },
      { name: 'Legacy Growth Partners', category: 'exit', description: 'Ongoing strategic partnership for the long arc.' },
      { name: 'Retire Rich. Leave Clean.', category: 'exit', description: 'The comprehensive exit-readiness program.' },
    ],
  },
];

export const PACKAGES: Package[] = [
  {
    id: 'magnet',
    name: 'Local Market Magnet',
    tagline: 'Get found. Get trusted. Get chosen.',
    monthlyPrice: 497,
    products: ['Map Magnet', 'Reputation Rocket'],
    deliverables: [
      'Google Business Profile optimization',
      'Business information management',
      'Service and content updates',
      'Google Business Profile posts',
      'Review request automation',
      'Review monitoring',
      'Review response assistance',
      'Reputation alerts',
      'Monthly performance reporting',
    ],
    problemSolved: 'Insufficient local visibility and weak online reputation.',
    recommendationRule: 'Customer acquisition is the primary actionable weakness.',
  },
  {
    id: 'insurance',
    name: 'Opportunity Insurance',
    tagline: 'Stop letting revenue slip through the cracks.',
    monthlyPrice: 697,
    products: ['Never Miss 24/7', 'Ring Recovery', 'Follow-Up Fortune', 'Quote Comeback'],
    deliverables: [
      '24/7 Receptionist',
      'Missed call recovery',
      'New-request follow-up',
      'Appointment booking',
      'Unsold estimate follow-up',
      'CRM integration',
      'Performance reporting',
    ],
    problemSolved:
      'Existing sales opportunities are being lost because of inconsistent customer communication and follow-up.',
    recommendationRule: 'Customer conversion is the primary actionable weakness.',
  },
  {
    id: 'engine',
    name: 'Hidden Revenue Engine',
    tagline: 'Your next customer may already be in your database.',
    monthlyPrice: 997,
    products: ['Revenue Resurrection', 'Referral Ripple', 'Recurring Rewards', 'Customer for Life'],
    deliverables: [
      'Eligible database segmentation',
      'Database reactivation campaigns',
      'Past customer engagement',
      'Referral campaigns',
      'Repeat business campaigns',
      'Membership and renewal campaigns',
      'Customer retention workflows',
      'Performance reporting',
    ],
    problemSolved: 'The business is failing to maximize the value of existing customer relationships.',
    recommendationRule:
      'Customer monetization is the primary actionable weakness and enough eligible contacts or repeat-business opportunities exist.',
  },
  {
    id: 'dominator',
    name: 'Local Market Dominator',
    tagline: 'Get found. Get trusted. Get booked. Get repeat business.',
    monthlyPrice: 1997,
    products: [
      'Everything in Local Market Magnet',
      'Everything in Opportunity Insurance',
      'Everything in Hidden Revenue Engine',
      'Command Central',
      'Profit Pulse',
    ],
    deliverables: [
      'All Local Market Magnet deliverables',
      'All Opportunity Insurance deliverables',
      'All Hidden Revenue Engine deliverables',
      'Command Central (all-in-one CRM)',
      'Profit Pulse (KPI dashboard)',
    ],
    problemSolved:
      'Multiple significant customer acquisition, conversion, retention and operational weaknesses.',
    recommendationRule:
      'At least two diagnostic categories score below 60 AND the combined package creates sufficient additional economic value. Never recommended solely because multiple scores are low.',
  },
];

export const packageById = (id: PackageId): Package => PACKAGES.find((p) => p.id === id)!;

export const formatPrice = (n: number): string => `$${n.toLocaleString('en-US')}`;
