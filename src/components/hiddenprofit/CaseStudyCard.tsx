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
    <article className="rounded-2xl border border-line bg-page p-6 shadow-sm">
      <div className="flex items-start gap-4">
        <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-raise">
          <Icon className="h-5 w-5 text-accent" />
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold  text-accent">{study.industry}</span>
            {study.placeholder && (
              <span className="rounded-full bg-warn/10 px-2 py-0.5 text-[10px] font-medium text-warn border border-warn/40">
                Illustrative Example
              </span>
            )}
          </div>
          <h3 className="mt-1 text-lg font-bold text-ink">{study.title}</h3>
        </div>
      </div>

      <p className="mt-4 text-sm text-ink-soft">{study.situation}</p>

      {expanded && (
        <div className="mt-4 space-y-3">
          <div>
            <p className="text-xs font-semibold  text-ink-faint">What was done</p>
            <p className="mt-1 text-sm text-ink-soft">{study.action}</p>
          </div>
          <div>
            <p className="text-xs font-semibold  text-good">Result</p>
            <p className="mt-1 text-sm font-semibold text-ink">{study.result}</p>
          </div>
        </div>
      )}

      <button
        onClick={handleToggle}
        className="mt-4 text-sm font-medium text-accent transition hover:text-accent"
        aria-expanded={expanded}
      >
        {expanded ? 'Show less' : 'Read the story →'}
      </button>
    </article>
  );
}
