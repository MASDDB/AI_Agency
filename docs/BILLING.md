# Billing — Stripe wiring for lillianmgmt.com

Prepared 2026-11-28. Source of truth for prices: **DR-2026-11-28-01** (ratified).

## Status: blocked on one thing

The Stripe CLI on this machine is configured for account `acct_1KYDK6G89z33c5iU` ("Lillianmgt"), but
**both the live and test keys expired on 2026-08-18**. Every API call returns
"The API key provided has expired."

Nothing can be created in Stripe until that is renewed. The clean fix, run by the Chairman in his own
terminal — it opens the browser and refreshes the stored key without any secret passing through chat:

```
stripe login
```

Then confirm with `stripe products list --limit 1`. After that, one command provisions the catalogue.

## What is already built

`scripts/provision_stripe.py` — idempotent provisioning, dry-run verified on 2026-11-28.

- 3 products, 13 prices, matching the ratified ladder exactly
- products matched by `metadata.slug`, prices by `lookup_key` — re-running creates nothing twice
- writes `stripe-catalog.json` with the real ids for the site to consume
- dry run prints every API call without writing

| Product | Price | Amount | Type |
|---|---|---:|---|
| Speed-to-Customer | `standard_monthly` | $297 | monthly |
| | `standard_annual` | $2,970 | yearly |
| | `done_for_you_monthly` | $497 | monthly |
| | `done_for_you_annual` | $4,970 | yearly |
| | `stc_setup` | $199 | one-time |
| After-Hours Call Coverage | `after_hours_monthly` | $497 | monthly |
| | `after_hours_annual` | $4,970 | yearly |
| | `overflow_monthly` | $897 | monthly |
| | `overflow_annual` | $8,970 | yearly |
| | `always_on_monthly` | $1,250 | monthly |
| | `always_on_annual` | $12,500 | yearly |
| | `coverage_setup` | $750 | one-time |
| Recovery Sprint | `sprint` | $3,500 | one-time |

Annual is ten months' price for twelve and waives setup, per DR-01.

## Recommended wiring: Payment Links first

Stripe Payment Links need no server code, no webhook, and no card data anywhere near this site. Each
price gets a link; the site buttons point at them. Customer Portal handles card updates, cancellation
and invoices.

That is enough to take money for all 5 recurring plans and both one-time items on day one. It is also the
least code that can break.

Upgrade to hosted Checkout plus a webhook only when we need:
- subscription state written back into Zuops (so the CRM shows who is paying)
- automated overage invoicing
- pro-rated tier changes mid-cycle

## When we do upgrade: what the webhook has to do

Endpoint `/.netlify/functions/stripe-webhook`, signature verified with `STRIPE_WEBHOOK_SECRET`.

Events: `checkout.session.completed`, `customer.subscription.created|updated|deleted`,
`invoice.payment_failed`, `invoice.paid`.

On each: upsert the customer's subscription state (plan, status, current period end, minutes allowance)
into Zuops custom fields and a tag, then log to `stripe-events.jsonl`. Never treat a checkout redirect as
proof of payment — the webhook is the proof.

## Overage

DR-01 says overage is invoiced monthly and capped at the next tier's price. Two ways:

1. **v1, manual.** The usage projection job flags accounts over allowance; an invoice is raised from the
   Stripe dashboard. Correct, slow, needs a human.
2. **v2, metered.** A metered price per minute plus a usage-record job reporting minutes each cycle.
   Stripe applies the cap logic only if we model it as separate tiers, so the cap stays a business rule
   enforced by us and stated in the agreement.

Do not ship metered billing before the first client — it locks the price structure to a mechanism we
have not measured.

## Restricted key scope — least privilege

Proposed key: 24 permissions, 2 read / 22 write. It works, but it grants the whole billing engine.

**Keep (5 write):** Products, Prices, Payment Links, Customers, Invoices.
That covers provisioning, checkout, portal sessions and overage invoicing.

**Optional (1 write):** Promotion Codes — only if we want a 100%-off code to test live checkout.
Otherwise create the code in the dashboard and leave the scope off.

**Drop the rest.** The ones that matter, by what they can do:

| Scope | What a leaked key could do |
|---|---|
| Credit Grants | hand out account credit — money, directly |
| Coupons + Promotion Codes | issue 100%-off discounts |
| Invoices + Credit Notes | create, void, or credit invoices |
| Subscriptions | change or cancel live plans |
| Quotes | issue quotes in the business's name |
| Tax Rates, Tax IDs | alter tax treatment |
| Billing Meters, Usage Records, Meter Events, Meter Adjustments | inject usage, which inflates overage billing |
| Checkout Sessions, Customer Portal, Features, Entitlements, Billing Alerts, Invoice Rendering Templates | unused by this build |

Good news: the key excludes Charges, Payouts, Balance and Account write — the genuinely dangerous
account-level powers are already out. What remains is billing-level, which is still real money.

Set an expiry on the key and rotate it when the build is stable.

## Environment variables (names only; values go in Netlify, never in the repo)
```
STRIPE_SECRET_KEY=            # restricted key, webhooks + checkout write only
STRIPE_WEBHOOK_SECRET=        # from the endpoint settings after the endpoint exists
VITE_STRIPE_PUBLISHABLE_KEY=  # publishable, safe in the bundle
VITE_LINK_STC_STANDARD=       # payment link URLs, one per purchasable price
VITE_LINK_STC_DFY=
VITE_LINK_COVERAGE_AFTER_HOURS=
VITE_LINK_COVERAGE_OVERFLOW=
VITE_LINK_COVERAGE_ALWAYS_ON=
VITE_LINK_SPRINT=
```

`netlify env:set NAME value` or the Netlify UI. The secret key must be a restricted key, not the
account's full secret key.

## What else "doing business" requires — split honestly

**Chairman only (financial, legal, identity):**

- Stripe account activation: business details, EIN, bank account for payouts. Stripe will not pay out
  without it.
- Tax position: whether Illinois sales tax applies to consulting and to the call-coverage service.
  Stripe Tax can calculate it, but the decision is the owner's or the accountant's.
- Terms of Service and refund/cancellation policy, reviewed once, referenced from checkout.
- 10DLC brand and campaign registration for the SMS number — separate from Stripe, still outstanding.
- Bookkeeping destination for Stripe payouts.

**Hermes:**

- Provision products and prices (script ready)
- Create payment links and wire every CTA button
- Success and cancel pages, receipt email copy
- Customer Portal link so a client can change a card without calling
- Webhook handler when we upgrade
- Usage projection job that raises the upgrade prompt per DR-01

## Verification standard for this work

A payment setup is not "done" because the button renders. It is done when a real test-mode payment
produces a real subscription object and the site shows the right plan afterwards. Test mode first, always.
