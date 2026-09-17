# Appointment Report Workflow Repair — 2026-09-17

## Scope and authorization

Chairman-approved repair of Votel workflow `trigger_appointment_scheduled_2` (Lillian Hidden Profit Intake / Booked Hidden Profit Recovery Report): pause, preserve rollback evidence, repair assessment lookup and report delivery, run isolated synthetic Business Freedom verification, and leave the workflow paused.

## Root cause evidence

- Steve McDeed’s appointment was created under the Recovery bookable while the later assessment classification was `business_freedom`.
- Production lookup for Steve’s email returned HTTP 404: no completed assessment record was available to the appointment workflow.
- The pre-repair report message displayed a blank score and report content limited to `{ "contact": "business_freedom" }`.
- A production synthetic submission initially also returned 404 from the lookup after successful intake submission. Netlify had served an older cached `audit-submit` function which did not write the email-to-assessment index consumed by `appointment-assessment-lookup`.

## Website repair

Commit: `fe61431 fix: persist goal-routed assessment for booking reports`

Files included:

- `netlify/functions/audit-submit.mjs`
- `netlify/functions/appointment-assessment-lookup.mjs`
- `src/pages/HiddenProfitGoalQuiz.tsx`
- `src/pages/HiddenProfitResults.tsx`
- `tests/audit-submit.test.mjs`

Verification before deployment:

- Node syntax checks passed.
- 20 focused intake tests passed.
- Production build, lint, and diff checks passed.

Deployment:

- Production deployment ID: `6aac4b68a0d3861d8ed3b886`
- Functions were rebuilt with Netlify function cache bypassed.

Post-deploy proof:

- A synthetic Business Freedom submission was accepted.
- The authenticated production lookup returned the full stored assessment, including score 42, goal, full answers, mission, primary opportunity, industry, and revenue range.
- A live browser probe with a synthetic Business Freedom payload selected the `business-freedom-review` bookable. No website route rewrite was needed; the deployed selector already works when it receives a valid Business Freedom result.

## Votel workflow changes

Workflow remains `DEACTIVATED`.

Changed email wrappers:

- `send_business_freedom_report`
- `send_profit_recovery_report`

Current body pattern:

```
Hi {{contact.first_name}},

[Report title] is ready.

{{generated report output}}

Lillian Management
```

This intentionally removes direct contact score interpolation from the email wrapper. The generation stages now provide the report content; a missing field cannot render a blank score header.

No workflow credential was changed. The webhook authorization value is intentionally not reproduced here; it remains in Votel’s stored workflow configuration. Credential rotation requires separate Chairman approval.

## Synthetic verification evidence

Synthetic contact: `Synthetic Freedom` / `synthetic-business-freedom-repair-20260917@example.invalid`

- The public Votel booking form was used, not the API-created booking, because the API-created booking did not emit an appointment trigger.
- Public bookings confirmed the service as `Lillian Management Business Freedom Review`.
- A temporary internal-only delivery route to `derrick@lillianmgmt.com` was authorized for one synthetic run and immediately restored to `{{contact.email}}` after verification.
- Votel message record `5e54a2b5-b471-4ba6-bad1-4dc63adbedf1` was queued at 2026-09-17 20:28 UTC with subject `Your Business Freedom Score Report`.
- The stored message body began with `Hi Synthetic`, followed by `Your Business Freedom Score Report is ready.`, then a substantive `BUSINESS FREEDOM SCORE REPORT` prepared for Synthetic Freedom. This proves the report generator received assessment content, rather than emitting the prior bare goal object.
- Final stored Business Freedom email-step recipient: `{{contact.email}}`; `bcc: []`; `cc: []`; `auto_send: true`.
- The workflow trigger was read back as deactivated after testing.

## Preserved test evidence

Four confirmed synthetic bookings remain attached to contact `f4bcbd64-6809-48af-b58f-64da4b0dcee3` for support inspection. Do not clean them up until Chairman approval.

## Remaining decision

The repaired workflow is ready but paused. Reactivation requires separate Chairman approval.
