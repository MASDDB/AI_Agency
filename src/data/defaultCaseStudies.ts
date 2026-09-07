import type { CaseStudyData } from '../components/hiddenprofit/CaseStudyCard';

/** Illustrative examples, not client case studies or verified results. */
export const DEFAULT_CASE_STUDIES: CaseStudyData[] = [
  {
    id: 'hvac-missed-calls',
    industry: 'HVAC',
    title: 'Fixing the After-Hours Call Leak',
    situation: 'A 12-truck HVAC company was routing after-hours calls to a generic voicemail. They estimated 30% of evening calls were going unanswered during peak season.',
    action: 'Installed a 24/7 AI receptionist that answered every call, qualified the Customer requests, and booked appointments directly into the dispatch calendar.',
    result: 'Recovered an estimated $60K–$120K in previously missed seasonal revenue within the first 90 days.',
    icon: 'phone',
    placeholder: true,
  },
  {
    id: 'plumbing-reactivation',
    industry: 'Plumbing',
    title: 'Database Reactivation Campaign',
    situation: 'A plumbing contractor with 3,500 past customers on file had never done systematic reactivation outreach.',
    action: 'Ran a compliant SMS + email reactivation campaign offering seasonal tune-up reminders to past customers who hadn’t booked in 18+ months.',
    result: 'Generated $28K–$52K in booked jobs within 30 days, work that was already paid for in the original acquisition.',
    icon: 'database',
    placeholder: true,
  },
  {
    id: 'electrical-data-room',
    industry: 'Electrical',
    title: 'From Messy Records to Buyer-Ready',
    situation: 'A $4M electrical contractor wanted to explore selling within 2 years, but financials were scattered across QuickBooks and spreadsheets with no clean add-back schedule.',
    action: 'Organized financials into a buyer-ready data room, documented SOPs, and created a normalized EBITDA report with clean add-backs.',
    result: 'Improved the owner’s perceived valuation clarity from "rough idea" to "very clear," and added an estimated 0.5x to the EBITDA multiple a buyer would accept.',
    icon: 'docs',
    placeholder: true,
  },
  {
    id: 'roofing-follow-up',
    industry: 'Roofing',
    title: 'Recovering Unfollowed Estimates',
    situation: 'A roofing company was generating 80+ customers per month but had no structured follow-up process after sending estimates.',
    action: 'Implemented automated multi-touch follow-up sequences on every unsold estimate, text, email, and phone, over a 14-day window.',
    result: 'Recovered an estimated 8–12% of previously lost estimates, translating to $120K–$180K in additional annual revenue.',
    icon: 'revenue',
    placeholder: true,
  },
];
