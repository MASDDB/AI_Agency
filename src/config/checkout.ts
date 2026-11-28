/**
 * Checkout configuration.
 *
 * The site ships with checkout OFF. Buttons keep their current behaviour until
 * a live payment link exists for that item, so a visitor can never reach a test-mode link or a dead page.
 *
 * To switch on: set VITE_CHECKOUT_MODE=live and the VITE_LINK_* values in Netlify,
 * then redeploy. No code change is needed.
 */

export type CheckoutKey =
  | "stcStandard"
  | "stcDoneForYou"
  | "coverageAfterHours"
  | "coverageOverflow"
  | "coverageAlwaysOn"
  | "sprint";

const MODE = (import.meta.env.VITE_CHECKOUT_MODE ?? "off").toLowerCase();

const LINKS: Record<CheckoutKey, string> = {
  stcStandard: import.meta.env.VITE_LINK_STC_STANDARD ?? "",
  stcDoneForYou: import.meta.env.VITE_LINK_STC_DFY ?? "",
  coverageAfterHours: import.meta.env.VITE_LINK_COVERAGE_AFTER_HOURS ?? "",
  coverageOverflow: import.meta.env.VITE_LINK_COVERAGE_OVERFLOW ?? "",
  coverageAlwaysOn: import.meta.env.VITE_LINK_COVERAGE_ALWAYS_ON ?? "",
  sprint: import.meta.env.VITE_LINK_SPRINT ?? "",
};

export const checkoutEnabled = MODE === "live";

/** Returns a usable checkout URL, or null when checkout is off or the link is missing. */
export function checkoutUrl(key?: CheckoutKey): string | null {
  if (!key || !checkoutEnabled) return null;
  const url = LINKS[key];
  return url.startsWith("https://buy.stripe.com/") && !url.includes("/test_") ? url : null;
}
