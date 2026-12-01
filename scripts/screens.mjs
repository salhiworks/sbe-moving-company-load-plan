#!/usr/bin/env node
// Visual review (PRODUCTION-WORKFLOW §8): every page type at 1440, 1280, 768,
// 390 and 320 px, the request form step by step, the receipt and the demo
// dashboard, as compressed JPEGs. Against a served demo build:
//   npm run build:demo && node scripts/serve.mjs dist --port 4192 &
//   node scripts/screens.mjs <out-dir> [http://127.0.0.1:4192] [--admin-only]
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from '@playwright/test';

const args = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const out = path.resolve(args[0] ?? 'screens');
const base = args[1] ?? 'http://127.0.0.1:4192';
fs.mkdirSync(out, { recursive: true });
const WIDTHS = [1440, 1280, 768, 390, 320];
const PAGES = {
  home: '/',
  services: '/services/',
  service: '/services/home-removals/',
  projects: '/projects/',
  project: '/projects/an-old-upright-piano/',
  about: '/about/',
  areas: '/areas/',
  contact: '/contact/',
  privacy: '/privacy/',
  notfound: '/no-such-page/',
};
const sharp = (await import('sharp')).default;
const save = async (page, name, full = true) => {
  const buf = await page.screenshot({ fullPage: full, type: 'png', timeout: 180_000 });
  const meta = await sharp(buf).metadata();
  const w = Math.min(meta.width, 900);
  await sharp(buf).resize({ width: w }).jpeg({ quality: 58, mozjpeg: true }).toFile(path.join(out, `${name}.jpg`));
};
const browser = await chromium.launch();
const adminOnly = process.argv.includes('--admin-only');
for (const width of adminOnly ? [] : WIDTHS) {
  const page = await browser.newPage({ viewport: { width, height: 900 } });
  page.setDefaultTimeout(180_000);
  for (const [name, url] of Object.entries(PAGES)) {
    await page.goto(base + url, { waitUntil: 'load', timeout: 180_000 });
    // Load the lazy photographs before a full-page capture.
    await page.evaluate(async () => {
      for (const img of document.querySelectorAll('img')) img.loading = 'eager';
      await Promise.all([...document.images].map((i) => (i.complete ? null : new Promise((r) => { i.onload = i.onerror = r; }))));
    });
    // Scroll through once so every photograph is decoded before the full-page capture.
    await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); } window.scrollTo(0, 0); });
    await page.waitForTimeout(600);
    await save(page, `${name}-${width}`);
  }
  // The form, step by step (from the Load Plan's link: size and items chosen).
  await page.goto(base + '/quote/?service=home-removals&size=3-bed&items=piano', { waitUntil: 'load', timeout: 180_000 });
  await page.getByRole('heading', { level: 2, name: /The move/ }).waitFor();
  await save(page, `quote-1-move-${width}`);
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByRole('heading', { level: 2, name: /From and to/ }).waitFor();
  await page.getByRole('group', { name: 'Moving from' }).getByLabel('Area or town').fill('Didsbury');
  await page.getByRole('group', { name: 'Moving from' }).getByLabel(/Postcode district/).fill('M20 2AB');
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByRole('alert').waitFor();
  await save(page, `quote-2-where-error-${width}`);
  await page.getByRole('button', { name: 'Keep only M20' }).click();
  await page.getByRole('group', { name: 'Moving to' }).getByLabel('Area or town').fill('Heaton Moor');
  await page.getByRole('group', { name: /Getting things out/ }).getByRole('checkbox', { name: 'Stairs inside the home' }).check();
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByRole('radio', { name: 'In two to six weeks' }).check();
  await save(page, `quote-3-when-${width}`);
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByRole('heading', { level: 2, name: /Packing and extras/ }).waitFor();
  await save(page, `quote-4-extras-${width}`);
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByLabel('Your name').fill('Rowan Example');
  await page.getByRole('textbox', { name: /^Email/ }).fill('rowan@upsticks-visitor.example');
  await save(page, `quote-5-you-${width}`);
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByRole('heading', { level: 2, name: /Check and send/ }).waitFor();
  await save(page, `quote-6-check-${width}`);
  await page.getByRole('button', { name: 'Send request' }).click();
  await page.locator('.receipt').waitFor();
  await save(page, `quote-7-receipt-${width}`);
  await page.close();
}
// The demo dashboard (the engine's), signed in.
for (const width of [1440, 390]) {
  // Signed in at desktop width (the demo's sign-in button), then shown at this width.
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  page.setDefaultTimeout(180_000);
  await page.goto(base + '/admin/', { waitUntil: 'networkidle', timeout: 180_000 });
  await page.waitForTimeout(1500);
  await page.getByRole('button', { name: /sign in/i }).first().click();
  await page.getByRole('button', { name: 'Sign out' }).first().waitFor({ timeout: 180_000 });
  await page.setViewportSize({ width, height: 900 });
  await page.waitForTimeout(1500);
  await save(page, `admin-leads-${width}`, false);
  await page.goto(base + '/admin/#/website', { waitUntil: 'load' });
  await page.waitForTimeout(1200);
  await save(page, `admin-website-${width}`, false);
  await page.close();
}
await browser.close();
console.log(`screens in ${out}`);
