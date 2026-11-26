#!/usr/bin/env node
/**
 * Builds public/og-image.png: the 1200x630 card shown when lillianmgmt.com is
 * shared as a link (LinkedIn, Slack, iMessage, X, email previews).
 *
 * Run:  npm run og
 *
 * How it works: the card is real HTML rendered by headless Chrome, not a
 * hand-assembled image. That is deliberate. The card has to carry the site's
 * own typeface (Inter), its own mark, and its own colour tokens, and the only
 * way to keep those in sync is to render the same ingredients a browser would.
 * There is no imagemagick, PIL or node-canvas on this machine, and a
 * substituted font on the most-shared asset is worse than no card at all.
 *
 * Dependencies: Node 18+, and a Chrome/Chromium binary. Override the binary
 * with CHROME_BIN if it is not on PATH as google-chrome.
 *
 * Inputs (read, never modified):
 *   public/fonts/inter-latin-var.woff2  the site's typeface
 *   public/lillian-mark.png             the brand mark, black on transparent
 *
 * Output:
 *   public/og-image.png                 1200x630 PNG
 *
 * The HTML is written to a scratch directory inside scripts/ and removed on
 * exit, so a failed render never leaves half a file behind.
 */

import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const CHROME = process.env.CHROME_BIN || 'google-chrome';
const WIDTH = 1200;
const HEIGHT = 630;
const OUT = join(ROOT, 'public/og-image.png');

const b64 = (path) => readFileSync(join(ROOT, path)).toString('base64');
const mark = b64('public/lillian-mark.png');
const interLatin = b64('public/fonts/inter-latin-var.woff2');
const interExt = b64('public/fonts/inter-latin-ext-var.woff2');

// The site's own tokens, copied from src/index.css so the card cannot drift
// from the page it represents.
const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<style>
  @font-face {
    font-family: 'Inter';
    font-style: normal;
    font-weight: 100 900;
    font-display: block;
    src: url(data:font/woff2;base64,${interLatin}) format('woff2');
    unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA,
      U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+2074, U+20AC, U+2122, U+2191,
      U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
  }
  @font-face {
    font-family: 'Inter';
    font-style: normal;
    font-weight: 100 900;
    font-display: block;
    src: url(data:font/woff2;base64,${interExt}) format('woff2');
    unicode-range: U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF,
      U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020,
      U+20A0-20AB, U+20AD-20C0, U+2113, U+2C60-2C7F, U+A720-A7FF;
  }

  * { margin: 0; padding: 0; box-sizing: border-box; }

  html, body {
    width: ${WIDTH}px;
    height: ${HEIGHT}px;
    overflow: hidden;
  }

  body {
    font-family: 'Inter', system-ui, sans-serif;
    background:
      radial-gradient(120% 90% at 14% -18%, rgb(105 212 255 / 0.17) 0%, rgb(105 212 255 / 0) 62%),
      radial-gradient(90% 80% at 88% 118%, rgb(105 212 255 / 0.10) 0%, rgb(105 212 255 / 0) 60%),
      linear-gradient(160deg, #061620 0%, #04090e 46%, #030a10 100%);
    color: #edf6fa;
    -webkit-font-smoothing: antialiased;
  }

  /* The site's grid veil: one repeating gradient, faded at the edges. */
  .veil {
    position: absolute;
    inset: 0;
    background-image:
      repeating-linear-gradient(90deg, rgb(105 212 255 / 0.07) 0 1px, transparent 1px 52px),
      repeating-linear-gradient(0deg, rgb(105 212 255 / 0.07) 0 1px, transparent 1px 52px);
    -webkit-mask-image: radial-gradient(115% 100% at 26% 8%, #000 0%, transparent 78%);
    mask-image: radial-gradient(115% 100% at 26% 8%, #000 0%, transparent 78%);
  }

  .card {
    position: relative;
    display: flex;
    flex-direction: column;
    height: 100%;
    padding: 64px 72px 56px;
  }

  .brand { display: flex; align-items: center; gap: 14px; }
  .brand img {
    width: 38px;
    height: 38px;
    object-fit: contain;
    /* The mark ships black; the ground is dark. */
    filter: invert(1);
  }
  .brand span {
    font-size: 21px;
    font-weight: 600;
    letter-spacing: -0.015em;
    color: #edf6fa;
  }

  h1 {
    margin-top: 92px;
    max-width: 1010px;
    font-size: 72px;
    line-height: 1.03;
    font-weight: 700;
    letter-spacing: -0.035em;
    color: #f4fbff;
    text-wrap: balance;
  }

  .spacer { flex: 1; }

  .rule {
    height: 1px;
    background: linear-gradient(90deg, rgb(105 212 255 / 0.34), rgb(105 212 255 / 0.06) 72%, rgb(105 212 255 / 0));
  }

  .foot {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 32px;
    margin-top: 28px;
  }
  .foot p {
    font-size: 20px;
    font-weight: 500;
    color: #a6c3d0;
    letter-spacing: -0.005em;
  }
  .pill {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    padding: 15px 26px;
    border-radius: 999px;
    background: #69d4ff;
    color: #031620;
    font-size: 19px;
    font-weight: 650;
    letter-spacing: -0.01em;
    white-space: nowrap;
  }
</style>
</head>
<body>
  <div class="veil"></div>
  <div class="card">
    <div class="brand">
      <img src="data:image/png;base64,${mark}" alt="" />
      <span>Lillian Management LLC</span>
    </div>

    <h1>Find the hidden profit already<br />inside your service business.</h1>

    <div class="spacer"></div>

    <div class="rule"></div>
    <div class="foot">
      <p>Chicagoland HVAC &middot; Plumbing &middot; Electrical</p>
      <span class="pill">Free Hidden Profit Check-Up</span>
    </div>
  </div>
</body>
</html>
`;

const scratch = join(ROOT, 'scripts/.og-image.build');
rmSync(scratch, { recursive: true, force: true });
mkdirSync(scratch, { recursive: true });
const page = join(scratch, 'card.html');
writeFileSync(page, html, 'utf8');

try {
  execFileSync(
    CHROME,
    [
      '--headless=new',
      '--disable-gpu',
      '--hide-scrollbars',
      '--force-device-scale-factor=1',
      `--window-size=${WIDTH},${HEIGHT}`,
      '--virtual-time-budget=4000',
      `--user-data-dir=${join(scratch, 'profile')}`,
      `--screenshot=${OUT}`,
      `file://${page}`,
    ],
    { stdio: ['ignore', 'ignore', 'pipe'] },
  );
} finally {
  rmSync(scratch, { recursive: true, force: true });
}

// Refuse to ship a card with the wrong dimensions; every platform crops or
// letterboxes a mismatched og:image.
const png = readFileSync(OUT);
const width = png.readUInt32BE(16);
const height = png.readUInt32BE(20);
if (width !== WIDTH || height !== HEIGHT) {
  throw new Error(`og-image.png is ${width}x${height}, expected ${WIDTH}x${HEIGHT}`);
}
console.log(`wrote public/og-image.png (${width}x${height}, ${Math.round(png.length / 1024)} KB)`);
