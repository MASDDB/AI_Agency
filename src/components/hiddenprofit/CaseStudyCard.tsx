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
