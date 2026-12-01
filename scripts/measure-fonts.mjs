#!/usr/bin/env node
// Measures the `size-adjust` of each metric-matched fallback face in
// src/styles/index.css: the width of sample text in the web font divided by
// its width in the local fallback at the same size. Run against a served
// build (it loads the site's own fonts):
//
//   npm run build:demo && node scripts/serve.mjs dist --port 4192 &
//   node scripts/measure-fonts.mjs [http://127.0.0.1:4192/]
//
// Needs Playwright's Chromium. Copy the percentages into the @font-face rules.
import { chromium } from '@playwright/test';

const url = process.argv[2] ?? 'http://127.0.0.1:4192/';
const HEADLINES = ['Up sticks. We’ll carry the rest.', 'Load the van', 'Everything that goes in the van', 'Wrapped before it leaves the room.', 'Where are you moving to?'];
const TEXT = [
  'Homes, flats and offices across Manchester packed, wrapped, carried and set down room by room — planned from a survey, so the quotation is for the move you really have.',
  'Get a moving quote Load the van Services Moves About Areas Contact',
];
const LABELS = ['REMOVALS · MANCHESTER AND AROUND', 'SURVEYED FIRST WRAPPED IN THE ROOM LABELLED BY ROOM', 'THIS WAY UP · HANDLE WITH CARE'];
const CASES = [
  { use: 'display (Young Serif 400)', family: "'Young Serif'", weight: 400, stretch: '100%', fallback: 'Georgia', fallbackWeight: 400, samples: HEADLINES },
  { use: 'text (Onest 400)', family: "'Onest Variable'", weight: 400, stretch: '100%', fallback: 'Arial', fallbackWeight: 400, samples: TEXT },
  { use: 'text bold (Onest 650)', family: "'Onest Variable'", weight: 650, stretch: '100%', fallback: 'Arial', fallbackWeight: 700, samples: TEXT },
  { use: 'labels (Big Shoulders Stencil 700)', family: "'Big Shoulders Stencil Variable'", weight: 700, stretch: '100%', fallback: "'Arial Narrow'", fallbackWeight: 700, samples: LABELS },
];

const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto(url, { waitUntil: 'load' });
await page.evaluate(() => document.fonts.ready);
const results = await page.evaluate(async (CASES) => {
  const measure = (family, weight, stretch, text) => {
    const span = document.createElement('span');
    span.textContent = text;
    Object.assign(span.style, { position: 'absolute', whiteSpace: 'nowrap', fontFamily: family, fontWeight: String(weight), fontStretch: stretch, fontSize: '100px' });
    document.body.append(span);
    const w = span.getBoundingClientRect().width;
    span.remove();
    return w;
  };
  const out = [];
  for (const c of CASES) {
    await document.fonts.load(`${c.weight} 100px ${c.family}`);
    let web = 0;
    let local = 0;
    for (const t of c.samples) {
      web += measure(c.family, c.weight, c.stretch, t);
      local += measure(c.fallback, c.fallbackWeight, '100%', t);
    }
    out.push({ use: c.use, fallback: c.fallback, sizeAdjust: `${((web / local) * 100).toFixed(1)}%` });
  }
  return out;
}, CASES);
console.table(results);
await browser.close();
