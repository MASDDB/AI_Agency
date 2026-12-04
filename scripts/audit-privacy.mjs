#!/usr/bin/env node
/**
 * Privacy discrepancy audit.
 *
 * Loads the real site in a real Chrome, records every third-party request, every cookie and every
 * storage key it writes, then reads the published privacy policy and reports what the site does that
 * the policy does not disclose — and what the policy claims that the site no longer does.
 *
 * No dependencies: Node's global WebSocket + fetch drive Chrome's DevTools protocol directly.
 *
 *   node scripts/audit-privacy.mjs                 audit https://lillianmgmt.com
 *   node scripts/audit-privacy.mjs https://x.com  audit another origin
 *
 * Exit 0 = no undisclosed trackers. Exit 1 = discrepancies found. Exit 2 = audit could not run.
 */

import { spawn } from 'node:child_process';
import { mkdtempSync, readFileSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const BASE = (process.argv[2] || 'https://lillianmgmt.com').replace(/\/$/, '');
const PAGES = ['/', '/services', '/hidden-profit', '/hvac-receptionist-chicago', '/privacy'];
const POLICY_PATH = '/privacy';
const CHROME = process.env.CHROME_PATH || '/usr/bin/google-chrome';

// Tracker domains → the vendor name a policy would have to name.
const VENDORS = [
  [/google-analytics\.com|analytics\.google\.com/, 'Google Analytics'],
  [/googletagmanager\.com/, 'Google Tag Manager'],
  [/doubleclick\.net|googleadservices\.com|googlesyndication\.com/, 'Google Ads'],
  [/facebook\.net|facebook\.com\/tr|connect\.facebook/, 'Meta'],
  [/licdn\.com|linkedin\.com|snap\.licdn/, 'LinkedIn'],
  [/eventn|jitsu/, 'Jitsu'],
  [/app\.lillianmgmt\.com/, 'Zuops'],
  [/stripe\.com|stripe\.network/, 'Stripe'],
];

// Cookie name → vendor. Anything not matching here is reported as unknown and needs a human look.
const COOKIE_VENDOR = [
  [/^_ga|^_gid|^_gat/, 'Google Analytics'],
  [/^_gcl/, 'Google Ads'],
  [/^_fb/, 'Meta'],
  [/^_li_|^_lc2_/, 'LinkedIn'],
  [/^__eventn/, 'Jitsu'],
  [/^zu-|^__dpl/, 'Zuops'],
  [/^__stripe/, 'Stripe'],
  [/^lillian-theme$/, null], // first-party preference, not a vendor
];

const vendorFor = (url) => { for (const [re, v] of VENDORS) if (re.test(url)) return v; return null; };
const vendorForCookie = (name) => {
  for (const [re, v] of COOKIE_VENDOR) if (re.test(name)) return v ?? 'first-party';
  return 'unknown';
};

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function launchChrome() {
  const dir = mkdtempSync(join(tmpdir(), 'privacy-audit-'));
  const proc = spawn(CHROME, [
    '--headless=new', '--remote-debugging-port=0', `--user-data-dir=${dir}`,
    '--no-first-run', '--no-default-browser-check', '--disable-gpu', '--no-sandbox',
    '--disable-features=Translate', 'about:blank',
  ], { stdio: 'ignore' });
  return { proc, dir };
}

async function portFrom(dir) {
  const active = join(dir, 'DevToolsActivePort');
  for (let i = 0; i < 100; i++) {
    if (existsSync(active)) {
      const [port] = readFileSync(active, 'utf8').split('\n');
      if (port) return Number(port);
    }
    await sleep(100);
  }
  throw new Error('Chrome did not open a debugging port');
}

class CDP {
  constructor(ws) {
    this.ws = ws; this.id = 0; this.pending = new Map(); this.handlers = [];
    ws.addEventListener('message', (ev) => {
      const msg = JSON.parse(ev.data);
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        msg.error ? reject(new Error(msg.error.message)) : resolve(msg.result);
      } else if (msg.method) {
        for (const h of this.handlers) h(msg);
      }
    });
  }
  send(method, params = {}, sessionId) {
    const id = ++this.id;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params, ...(sessionId ? { sessionId } : {}) }));
    });
  }
  on(fn) { this.handlers.push(fn); }
}

async function auditPage(cdp, url) {
  const requests = new Set();
  const cookies = new Map();

  cdp.on((msg) => {
    if (msg.method === 'Network.requestWillBeSent') {
      try { requests.add(new URL(msg.params.request.url).hostname); } catch {}
    }
    if (msg.method === 'Network.responseReceived') {
      const { response } = msg.params;
      try { requests.add(new URL(response.url).hostname); } catch {}
      if (response.headers?.['set-cookie']) cookies.set(response.url, response.headers['set-cookie']);
    }
  });

  const { targetId } = await cdp.send('Target.createTarget', { url: 'about:blank' });
  const { sessionId } = await cdp.send('Target.attachToTarget', { targetId, flatten: true });
  // Auto-attach catches cross-origin iframes (the chat widget) as separate sessions.
  await cdp.send('Target.setAutoAttach', { autoAttach: true, waitForDebuggerOnStart: false, flatten: true }, sessionId).catch(() => {});
  await cdp.send('Network.enable', {}, sessionId);
  await cdp.send('Page.enable', {}, sessionId);
  await cdp.send('Runtime.enable', {}, sessionId);
  await cdp.send('Page.navigate', { url }, sessionId);
  await sleep(9000);

  let storage = { local: [], session: [] };
  try {
    const r = await cdp.send('Runtime.evaluate', {
      expression: `JSON.stringify({ local: Object.keys(localStorage), session: Object.keys(sessionStorage) })`,
      returnByValue: true,
    }, sessionId);
    storage = JSON.parse(r.result.value || '{}');
  } catch {}

  let text = '';
  try {
    const r = await cdp.send('Runtime.evaluate', { expression: 'document.body.innerText', returnByValue: true }, sessionId);
    text = r.result.value || '';
  } catch {}

  await cdp.send('Target.closeTarget', { targetId });
  return { requests: [...requests], storage, text };
}

(async () => {
  const { proc, dir } = launchChrome();
  const port = await portFrom(dir);
  const version = await (await fetch(`http://127.0.0.1:${port}/json/version`)).json();
  const ws = new WebSocket(version.webSocketDebuggerUrl);
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = () => rej(new Error('ws failed')); });
  const cdp = new CDP(ws);
  await cdp.send('Network.enable');

  const observedHosts = new Set();
  const allStorage = { local: new Set(), session: new Set() };
  let policyText = '';

  for (const path of PAGES) {
    const url = BASE + path;
    const res = await auditPage(cdp, url);
    res.requests.forEach((h) => observedHosts.add(h));
    (res.storage.local || []).forEach((k) => allStorage.local.add(k));
    (res.storage.session || []).forEach((k) => allStorage.session.add(k));
    if (path === POLICY_PATH) policyText = res.text;
    process.stdout.write(`  scanned ${path}\n`);
  }

  const cookieRes = await cdp.send('Network.getAllCookies');
  const cookies = cookieRes.cookies;

  ws.close();
  proc.kill();

  const policy = policyText.toLowerCase();
  const mentions = (term) => policy.includes(term.toLowerCase());

  // Third-party hosts, grouped by vendor.
  const siteHost = new URL(BASE).hostname;
  const thirdParty = [...observedHosts].filter((h) => h && !h.endsWith(siteHost.replace(/^www\./, '')));
  const vendorHosts = new Map();
  const unknownHosts = [];
  for (const h of thirdParty) {
    const v = vendorFor(h);
    if (v) { if (!vendorHosts.has(v)) vendorHosts.set(v, []); vendorHosts.get(v).push(h); }
    else if (!/lillianmgmt\.com$/.test(h)) unknownHosts.push(h);
  }

  // Cookies on our own domain, grouped by vendor.
  const ourCookies = cookies.filter((c) => c.domain.replace(/^\./, '').endsWith(siteHost.replace(/^www\./, '')));
  const vendorCookies = new Map();
  const unknownCookies = [];
  for (const c of ourCookies) {
    const v = vendorForCookie(c.name);
    if (v === 'unknown') { unknownCookies.push(c.name); continue; }
    if (!vendorCookies.has(v)) vendorCookies.set(v, []);
    vendorCookies.get(v).push(c.name);
  }

  const gaps = [];
  const stale = [];

  console.log('\nTHIRD-PARTY HOSTS OBSERVED');
  for (const [v, hosts] of [...vendorHosts].sort()) {
    const declared = mentions(v);
    console.log(`  ${declared ? 'OK      ' : 'UNDISCLOSED'}  ${v.padEnd(18)} ${hosts.slice(0, 3).join(', ')}`);
    if (!declared) gaps.push(`${v} loads on the site but the policy never names it`);
  }
  if (unknownHosts.length) {
    console.log(`  REVIEWED?   unclassified       ${[...new Set(unknownHosts)].slice(0, 5).join(', ')}`);
  }

  console.log('\nCOOKIES WRITTEN ON ' + siteHost.toUpperCase());
  for (const [v, names] of [...vendorCookies].sort()) {
    if (v === 'first-party') continue;
    const declared = mentions(v) || names.some((n) => mentions(n));
    console.log(`  ${declared ? 'OK      ' : 'UNDISCLOSED'}  ${v.padEnd(18)} ${names.join(', ')}`);
    if (!declared) gaps.push(`cookies ${names.join(', ')} are set but no vendor or cookie is named in the policy`);
  }
  if (unknownCookies.length) console.log(`  REVIEWED?   unclassified       ${unknownCookies.join(', ')}`);

  console.log('\nSTORAGE KEYS');
  console.log(`  localStorage:    ${[...allStorage.local].join(', ') || '(none)'}`);
  console.log(`  sessionStorage:  ${[...allStorage.session].join(', ') || '(none)'}`);

  // Claims made by the policy that nothing on the site supports.
  for (const [re, v] of VENDORS) {
    if (mentions(v) && !vendorHosts.has(v) && !vendorCookies.has(v)) stale.push(`${v} is named in the policy but was not observed`);
  }
  if (stale.length) {
    console.log('\nSTALE CLAIMS (policy names, site does not do)');
    stale.forEach((s) => console.log(`  ${s}`));
  }

  console.log('\nRESULT');
  if (!gaps.length) {
    console.log('  No undisclosed trackers found across ' + PAGES.length + ' pages.');
    process.exit(0);
  }
  console.log(`  ${gaps.length} discrepanc${gaps.length === 1 ? 'y' : 'ies'}:`);
  gaps.forEach((g) => console.log(`    - ${g}`));
  process.exit(1);
})().catch((err) => {
  console.error('audit failed:', err.message);
  process.exit(2);
});
