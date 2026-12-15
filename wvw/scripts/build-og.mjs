#!/usr/bin/env node
/**
 * Render the social preview card + PNG app icons (committed in public/):
 *
 *   public/og-image.jpg          1200×630 link-preview card (og:image) from scripts/og-card.html
 *   public/icon-192.png / -512   manifest + favicon PNGs from public/favicon.svg
 *   public/apple-touch-icon.png  180×180, full-bleed (iOS rounds the corners itself)
 *
 * Needs Playwright with Chromium (not a dependency of this module):
 *   npm i -g playwright && npx playwright install chromium   (or any env that has it)
 *   npm run build:og
 */
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const pub = join(root, 'public');

const browser = await chromium.launch();
const card = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
await card.goto(pathToFileURL(join(root, 'scripts', 'og-card.html')).href);
await card.waitForLoadState('networkidle');
await card.screenshot({ path: join(pub, 'og-image.jpg'), type: 'jpeg', quality: 86 });

// Inline the logo: a page made with setContent() may not load file:// images.
const logo = `data:image/svg+xml;base64,${readFileSync(join(pub, 'favicon.svg')).toString('base64')}`;
for (const [name, size, bg] of [
  ['icon-192.png', 192, null],
  ['icon-512.png', 512, null],
  ['apple-touch-icon.png', 180, '#0c1016'],
]) {
  const p = await browser.newPage({ viewport: { width: size, height: size }, deviceScaleFactor: 1 });
  await p.setContent(
    `<style>*{margin:0}body{background:${bg ?? 'transparent'}}img{display:block;width:${size}px;height:${size}px}</style>` +
      `<img src="${logo}">`,
  );
  await p.waitForLoadState('networkidle');
  await p.screenshot({ path: join(pub, name), omitBackground: !bg });
}
await browser.close();
console.log('wrote public/og-image.jpg, icon-192.png, icon-512.png, apple-touch-icon.png');
