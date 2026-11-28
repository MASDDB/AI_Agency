import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { checkoutUrl, type CheckoutKey } from '../config/checkout';

type Props = {
  href: string;
  label: string;
  external?: boolean;
  featured?: boolean;
  checkoutKey?: CheckoutKey;
  buyLabel?: string;
};

/**
 * Renders a Stripe payment link when checkout is enabled and a live link exists,
 * otherwise falls back to the existing CTA. One component so every price on the
 * site behaves the same way.
 */
export default function PlanCta({ href, label, external, featured, checkoutKey, buyLabel }: Props) {
  const buy = checkoutUrl(checkoutKey);
  const cls = `w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all duration-200 ${
    featured
      ? 'bg-accent text-page hover:opacity-90'
      : 'bg-surface border border-accent/50 text-ink hover:border-accent hover:bg-accent/10'
  }`;
  const body = (
    <>
      {label} <ArrowRight className="h-4 w-4" />
    </>
  );

  if (buy) return <a href={buy} className={cls}>{buyLabel ?? label} <ArrowRight className="h-4 w-4" /></a>;
  if (external) return <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>{body}</a>;
  return <Link to={href} className={cls}>{body}</Link>;
}
