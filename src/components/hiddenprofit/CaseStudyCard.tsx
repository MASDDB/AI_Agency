import { useState } from 'react';
import { TrendingUp, Phone, Database, FileCheck } from 'lucide-react';
import { trackCaseStudyViewed } from '../../lib/funnelAnalytics';

export interface CaseStudyData {
  id: string;
  industry: string;
  title: string;
  situation: string;
  action: string;
  result: string;
  icon: 'phone' | 'database' | 'docs' | 'revenue';
  placeholder: boolean;
}

const ICONS = {
  phone: Phone,
  database: Database,
  docs: FileCheck,
  revenue: TrendingUp,
};

/**
 * Individual case study card with clearly-labeled placeholder content.
 * Includes a visible "Illustrative Example" badge when placeholder data is used.
 */
export function CaseStudyCard({ study, index }: { study: CaseStudyData; index: number }) {
  const [expanded, setExpanded] = useState(false);
  const Icon = ICONS[study.icon];

  const handleToggle = () => {
    if (!expanded) {
      trackCaseStudyViewed(index, study.title);
    }
    setExpanded(!expanded);
  };

  return (
    <article className="rounded-2xl border border-[#193341] bg-[#050f15] p-6 shadow-sm">
      <div className="flex items-start gap-4">
        <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-[#022e41]">
          <Icon className="h-5 w-5 text-[#69d4ff]" />
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold uppercase tracking-wide text-[#69d4ff]">{study.industry}</span>
            {study.placeholder && (
              <span className="rounded-full bg-[#2a2510] px-2 py-0.5 text-[10px] font-medium text-[#fbbf24] border border-[#4a3f12]">
                Illustrative Example
              </span>
            )}
          </div>
          <h3 className="mt-1 text-lg font-bold text-white">{study.title}</h3>
        </div>
      </div>

      <p className="mt-4 text-sm text-[#a5c2cf]">{study.situation}</p>

      {expanded && (
        <div className="mt-4 space-y-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-[#7a9caa]">What was done</p>
            <p className="mt-1 text-sm text-[#a5c2cf]">{study.action}</p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-[#4ade80]">Result</p>
            <p className="mt-1 text-sm font-semibold text-white">{study.result}</p>
          </div>
        </div>
      )}

      <button
        onClick={handleToggle}
        className="mt-4 text-sm font-medium text-[#69d4ff] transition hover:text-[#bfe8ff]"
        aria-expanded={expanded}
      >
        {expanded ? 'Show less' : 'Read the story →'}
      </button>
    </article>
  );
}

/**
 * Default case study data — all clearly labeled as illustrative/placeholder.
 */
export const DEFAULT_CASE_STUDIES: CaseStudyData[] = [
  {
    id: 'hvac-missed-calls',
    industry: 'HVAC',
    title: 'Fixing the After-Hours Call Leak',
    situation: 'A 12-truck HVAC company was routing after-hours calls to a generic voicemail. They estimated 30% of evening calls were going unanswered during peak season.',
    action: 'Installed a 24/7 AI receptionist that answered every call, qualified the lead, and booked appointments directly into the dispatch calendar.',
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
    result: 'Generated $28K–$52K in booked jobs within 30 days — work that was already paid for in the original acquisition.',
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
    situation: 'A roofing company was generating 80+ leads per month but had no structured follow-up process after sending estimates.',
    action: 'Implemented automated multi-touch follow-up sequences on every unsold estimate — text, email, and phone — over a 14-day window.',
    result: 'Recovered an estimated 8–12% of previously lost estimates, translating to $120K–$180K in additional annual revenue.',
    icon: 'revenue',
    placeholder: true,
  },
];