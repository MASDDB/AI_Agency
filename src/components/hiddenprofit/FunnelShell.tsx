import { type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';
import ThemeToggle from '../ThemeToggle';

interface FunnelShellProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
}

/**
 * Shell for Hidden Profit funnel pages.
 * The aurora and grid sit behind a relative, overflow-hidden canvas so the
 * ambient field never produces a scrollbar or intercepts a click.
 */
export function FunnelShell({ eyebrow, title, subtitle, children }: FunnelShellProps) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-page text-ink">
      <div className="aurora" aria-hidden="true" />
      <div className="grid-veil" aria-hidden="true" />

      <div className="relative mx-auto flex min-h-screen max-w-3xl flex-col px-4 py-5 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/hidden-profit"
            className="group inline-flex items-center gap-3 text-sm font-semibold text-ink transition-colors duration-300 hover:text-accent"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface transition-transform duration-500 ease-smooth group-hover:-translate-y-0.5">
              <img
                src="/Lillian_Head_White_192x192.png"
                alt=""
                width={24}
                height={24}
                className="brand-mark h-6 w-6 object-contain"
              />
            </span>
            Lillian Management LLC
          </Link>

          <div className="flex items-center gap-4 text-sm">
            <Link to="/hidden-profit/privacy" className="text-ink-soft transition-colors duration-300 hover:text-accent">
              Privacy
            </Link>
            <Link to="/terms" className="text-ink-soft transition-colors duration-300 hover:text-accent">
              Terms
            </Link>
            <ThemeToggle className="sm:inline-flex" />
          </div>
        </div>

        <div className="card mb-8 p-6 shadow-card sm:p-8">
          {eyebrow ? <p className="chip mb-4">{eyebrow}</p> : null}
          <h1 className="display-2 max-w-2xl text-ink">{title}</h1>
          {subtitle ? (
            <p className="mt-4 max-w-2xl text-base leading-7 text-ink-soft sm:text-lg">{subtitle}</p>
          ) : null}
        </div>

        <div className="flex-1">{children}</div>

        <footer className="mt-10 flex items-start gap-3 border-t border-line pt-5 text-xs leading-6 text-ink-faint">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
          <p>
            This assessment is for educational and diagnostic purposes only. It is not legal, tax, financial,
            investment, lending, or valuation advice. Results are based on the information you provide and
            industry benchmarks.
          </p>
        </footer>
      </div>
    </div>
  );
}
