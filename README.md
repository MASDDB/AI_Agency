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

## Deployment and setup

See `DEPLOYMENT_SCORECARD.md` for:
- scorecard subdomain setup
- Netlify routing details
- Supabase environment variables
- `scorecard-capture` fallback behavior
- local development and verification notes
