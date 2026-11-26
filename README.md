# Lillian Management Marketing Site + Scorecard Funnel

This repo powers the Lillian Management LLC marketing site and its branded Legacy Readiness Scorecard funnel.

## What lives here

- Main marketing pages for Lillian Management LLC
- The scorecard funnel routes:
  - `/scorecard`
  - `/scorecard/assessment`
  - `/scorecard/results`
  - `/scorecard/book`
  - `/scorecard/privacy`
- Netlify function handling scorecard submissions:
  - `netlify/functions/scorecard-submit.mjs`

## Scorecard persistence

The scorecard submit flow calculates results immediately and attempts to persist every submission into the RRLC/LAOS Supabase project.

Persistence path:
1. Try direct Supabase REST storage when configured
2. Fall back to the deployed `scorecard-capture` Supabase Edge Function when direct storage fails
3. Optionally fan out to a webhook if configured

This keeps the funnel resilient while still storing real leads.

## Booking flow

The scorecard review CTA currently points to:
- `https://cal.com/derrick-barnett-kxiqoc/30min`

## Contact form intake

`/contact` posts to `netlify/functions/contact-submit.mjs`, which forwards to a
**separate** Votel webhook and marks every record as its own pipeline.

- Required env vars: `VOTEL_CONTACT_WEBHOOK_URL`, `VOTEL_CONTACT_WEBHOOK_TOKEN` (optional).
- Deliberately NOT the Hidden Profit webhook: contact inquiries carry
  `kind: "contact_inquiry"`, `pipeline: "contact_inquiries"`, and
  `diagnostics.scored: false`, so generic enquiries are never scored, qualified,
  or blended into Hidden Profit Check-Up submissions.
- If the webhook is unconfigured or fails, the function returns 503/502 and the
  page shows a prefilled `mailto:` fallback plus the phone number. Nothing is
  silently discarded, and there is no fake success state.
- Local test: `node --test tests/contact-submit.test.mjs`

## Social share card

`public/og-image.png` is the 1200×630 card that appears when the site is shared
as a link. It is generated, not hand-made:

```
npm run og
```

`scripts/build-og-image.mjs` renders real HTML through headless Chrome, reading
the site's own typeface (`public/fonts/inter-latin-var.woff2`) and its own mark
(`public/lillian-mark.png`), and copies its colour tokens from `src/index.css`.
Change the mark, the font or the headline, re-run the command, and the card
follows. Requires a Chrome/Chromium binary on PATH; set `CHROME_BIN` to point at
a specific one. The script fails loudly if Chrome produces anything other than
1200×630.

## Deployment and setup

See `DEPLOYMENT_SCORECARD.md` for:
- scorecard subdomain setup
- Netlify routing details
- Supabase environment variables
- `scorecard-capture` fallback behavior
- local development and verification notes
