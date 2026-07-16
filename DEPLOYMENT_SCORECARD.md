# Scorecard Subdomain Deployment Notes

Target subdomain:
- `scorecard.lillianmgmt.com`

This repo is a Vite + React SPA deployed on Netlify.
The scorecard funnel has been built to work in two modes:

1. Path mode on the main site
- `/scorecard`
- `/scorecard/assessment`
- `/scorecard/results`
- `/scorecard/book`
- `/scorecard/privacy`

2. Subdomain mode on `scorecard.lillianmgmt.com`
- `/`
- `/assessment`
- `/results`
- `/book`
- `/privacy`

The app automatically detects when the hostname begins with `scorecard.` and serves the funnel at the subdomain root.

## Netlify setup

1. Point the subdomain to the same Netlify site used by `lillianmgmt.com`
2. Add `scorecard.lillianmgmt.com` as a custom domain in Netlify
3. Configure DNS with either:
   - CNAME `scorecard` -> your Netlify site hostname
   - or the DNS records Netlify provides for the custom domain
4. Ensure SSL is issued for the subdomain

## SPA routing

`netlify.toml` already includes the SPA redirect:
- `/* -> /index.html`

It also includes the scorecard API redirect:
- `/api/scorecard/submit -> /.netlify/functions/scorecard-submit`

## Scorecard storage behavior

The submit endpoint now persists every scorecard submission into the LAOS/RRLC Supabase table:
- `public.laos_scorecard_leads`

The production-safe bridge is the Supabase Edge Function:
- `scorecard-capture`

The Netlify function attempts direct REST persistence first when credentials are available. If direct insert fails because of local env mismatch, network differences, or table-policy friction, it automatically falls back to the deployed `scorecard-capture` function, which writes with the project service role server-side.

Webhook fan-out remains optional secondary delivery.

Storage priority:
1. Save directly to Supabase REST when configured and accepted
2. Fall back to the `scorecard-capture` Supabase Edge Function
3. Send webhook if configured
4. Always return calculated score results to the frontend

Possible `storageMode` values returned by the API:
- `supabase_and_webhook`
- `supabase_only`
- `webhook_only`
- `results_only`

## Environment variables

Set these in Netlify for production:
- `NEXT_PUBLIC_BOOKING_URL`
- `NOTIFICATION_EMAIL`
- `SCORECARD_WEBHOOK_URL` (optional)

For Supabase-backed persistence, set either the dedicated scorecard keys or the generic Supabase keys:
- `SCORECARD_SUPABASE_URL`
- `SCORECARD_SUPABASE_SERVICE_ROLE_KEY` preferred, or `SCORECARD_SUPABASE_ANON_KEY`
- `SCORECARD_CAPTURE_FUNCTION_URL` (optional override; defaults to the deployed RRLC capture function)

Supported fallback aliases:
- `SUPABASE_URL`
- `SUPABASE_SERVICE_ROLE_KEY`
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

Recommended production setup:
- `SCORECARD_SUPABASE_URL=https://froghdvyetdnenazhnrn.supabase.co`
- `SCORECARD_SUPABASE_SERVICE_ROLE_KEY=[REDACTED]`
- `SCORECARD_CAPTURE_FUNCTION_URL=https://froghdvyetdnenazhnrn.supabase.co/functions/v1/scorecard-capture`
- `NEXT_PUBLIC_BOOKING_URL=https://cal.com/derrick-barnett-kxiqoc/30min`

Notes:
- `SCORECARD_SUPABASE_SERVICE_ROLE_KEY` is preferred because the function runs server-side.
- The anon key can work only if the target table has an anonymous insert policy.
- The remote Supabase project must already have the `laos_scorecard_leads` table migration applied.
- The capture-function fallback is the current source of truth for guaranteed storage if direct local REST insert behavior differs between environments.

## Local development

For plain frontend development:
```bash
npm run dev
```

For the full funnel including the serverless endpoint:
```bash
netlify dev
```

If you use `npm run dev` only, the UI can still generate a local fallback score when the API route is unavailable.

To test real persistence locally, the function environment must include Supabase credentials and the target remote table must exist.
