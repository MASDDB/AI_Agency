#!/usr/bin/env node
// Generates public/sitemap.xml from the canonical route list + blog slugs.
// Run: node scripts/build-sitemap.mjs (wired into the build script so the
// sitemap can never drift from the actual pages).
import { writeFileSync } from 'fs';
import { resolve } from 'path';

const BASE = 'https://lillianmgmt.com';

// Static routes: [path, changefreq, priority] — mirrors src/App.tsx <Route> list.
// Blog posts: [path, lastmod-optional] appended with 'monthly', 0.6.
const PAGES = [
  ['/', 'weekly', '1.0'],
  ['/services', 'monthly', '0.9'],
  ['/industries', 'monthly', '0.8'],
  ['/about', 'monthly', '0.5'],
  ['/contact', 'monthly', '0.6'],
  ['/blog', 'weekly', '0.7'],
  ['/book-demo', 'monthly', '0.6'],
  ['/hidden-profit', 'weekly', '0.9'],
  ['/hvac-receptionist-chicago', 'monthly', '0.8'],
  ['/hvac-missed-call-cost', 'monthly', '0.7'],
  ['/hvac-ai-vs-answering-service', 'monthly', '0.7'],
  ['/hvac-after-hours-calls', 'monthly', '0.7'],
  ['/hvac-database-reactivation', 'monthly', '0.7'],
  ['/privacy', 'yearly', '0.3'],
  ['/terms', 'yearly', '0.3'],
];

const BLOG_POSTS = [
  'ai-receptionists-transform-hvac-plumbing-electrical-businesses',
  'missed-calls-cost-service-business-revenue-analysis',
  'database-reactivation-strategy-dead-customers-30k-monthly-revenue',
  'traditional-answering-services-fail-hvac-plumbing-contractors',
  'ai-vs-hiring-staff-cost-analysis-service-contractors',
];

// Deliberately excluded: /scorecard/* (campaign pages), /hidden-profit/quiz,
// /hidden-profit/results|apply|book|thank-you|privacy (funnel internals),
// /checkup/report/:token (per-prospect secure reports — never public),
// /audit-checkup (legacy redirect).

const today = new Date().toISOString().slice(0, 10);
let body = '';
for (const [path, freq, priority] of PAGES) {
  body += `  <url>
    <loc>${BASE}${path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${freq}</changefreq>
    <priority>${priority}</priority>
  </url>
`;
}
for (const slug of BLOG_POSTS) {
  body += `  <url>
    <loc>${BASE}/blog/${slug}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>
`;
}

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${body}</urlset>
`;
writeFileSync(resolve(process.cwd(), 'public/sitemap.xml'), xml);
console.log('[build-sitemap]', PAGES.length + BLOG_POSTS.length, 'urls written');
