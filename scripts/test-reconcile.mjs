// Local check of the reconcile selector. No network, no Netlify runtime.
import { selectReconcilable } from '../netlify/functions/lib/reconcile-core.mjs';

const now = '2026-11-30T12:00:00.000Z';
const hoursAgo = (h) => new Date(Date.parse(now) - h * 36e5).toISOString();
const base = (over = {}) => ({
  submissionId: 'x',
  submittedAt: hoursAgo(5),
  webhookPayload: { email: 'a@b.c' },
  crmDelivered: false,
  reconciledAt: null,
  ...over,
});

const cases = [
  ['delivered already', base({ crmDelivered: true }), false],
  ['reconciled already', base({ reconciledAt: hoursAgo(1) }), false],
  ['too fresh (30 min)', base({ submittedAt: hoursAgo(0.5) }), false],
  ['too old (40 days)', base({ submittedAt: hoursAgo(40 * 24) }), false],
  ['normal failure (5 h)', base(), true],
  ['no payload', base({ webhookPayload: null }), false],
  ['bad date', base({ submittedAt: 'not-a-date' }), false],
  ['null record', null, false],
];

let pass = 0;
for (const [name, record, expected] of cases) {
  const out = selectReconcilable([{ key: 'k', record }], now);
  const got = out.length === 1;
  const ok = got === expected;
  if (ok) pass += 1;
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name.padEnd(22)} expected ${expected} got ${got}`);
}
console.log(`\n${pass}/${cases.length} controls pass`);
process.exit(pass === cases.length ? 0 : 1);
