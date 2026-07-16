import { useEffect, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { scorecardPath, scorecardPrivacyPath } from '../../lib/site';

interface ScorecardShellProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
}

export function ScorecardShell({ eyebrow, title, subtitle, children }: ScorecardShellProps) {
  useEffect(() => {
    document.title = `${title} | Lillian Management LLC`;
  }, [title]);

  return (
    <div className="min-h-screen bg-[#03070a] text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(105,212,255,0.18),_transparent_34%),radial-gradient(circle_at_bottom_right,_rgba(3,38,54,0.55),_transparent_32%)] pointer-events-none" />
      <div className="relative mx-auto flex min-h-screen max-w-3xl flex-col px-4 py-5 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-center justify-between gap-4">
          <Link to={scorecardPath} className="inline-flex items-center gap-3 text-sm font-semibold tracking-[0.2em] text-[#a5c2cf] uppercase">
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#032636] bg-[#08131a]">
              <img src="/Lillian_Head_White_192x192.png" alt="Lillian Management" className="h-6 w-6 object-contain" />
            </span>
            Lillian Management LLC
          </Link>
          <Link to={scorecardPrivacyPath} className="text-sm text-[#a5c2cf] transition hover:text-[#69d4ff]">
            Privacy
          </Link>
        </div>

        <div className="mb-8 rounded-[28px] border border-[#032636] bg-[#08131a]/95 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.45)] sm:p-8">
          {eyebrow ? <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-[#69d4ff]">{eyebrow}</p> : null}
          <h1 className="max-w-2xl text-3xl font-semibold leading-tight sm:text-4xl">{title}</h1>
          {subtitle ? <p className="mt-4 max-w-2xl text-base leading-7 text-[#a5c2cf] sm:text-lg">{subtitle}</p> : null}
        </div>

        <div className="flex-1">{children}</div>

        <footer className="mt-10 border-t border-[#032636] pt-5 text-xs leading-6 text-[#7ea0af]">
          This scorecard is for educational and diagnostic purposes only. It is not legal, tax, financial, investment, lending, or valuation advice. Results are based on the information provided and are not a guarantee of funding, business valuation, sale price, or buyer interest.
        </footer>
      </div>
    </div>
  );
}
