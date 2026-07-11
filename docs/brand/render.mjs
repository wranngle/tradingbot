// Regenerates tradingbot-wordmark-{light,dark}.png from wordmark.html.
// Brand-native: only sampled token is README.md:5's badge hex A371F7 (org-wide
// wranngle purple, verbatim). No repo-specific DESIGN.md/tokens.json exists
// for tradingbot (confirmed absent) so no other color/icon is invented.
// Usage: NODE_PATH=<repo-with-playwright-installed>/node_modules node render.mjs
import { chromium } from 'playwright';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const outDir = path.dirname(fileURLToPath(import.meta.url));
const htmlPath = path.join(outDir, 'wordmark.html');

const variants = [
  { name: 'light', color: '#A371F7', file: 'tradingbot-wordmark-light.png' }, // verbatim repo brand hex (README.md:5), for white bg
  { name: 'dark',  color: '#cbaefa', file: 'tradingbot-wordmark-dark.png' },  // same hue, lightened tint for near-black bg legibility (matches org convention, e.g. n8n docs/brand)
];

const browser = await chromium.launch();
for (const v of variants) {
  const page = await browser.newPage({ viewport: { width: 1200, height: 320 } });
  await page.goto('file://' + htmlPath);
  await page.evaluate((color) => {
    document.documentElement.style.setProperty('--ink', color);
  }, v.color);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(80);
  await page.screenshot({ path: path.join(outDir, v.file), omitBackground: true });
  await page.close();
}
await browser.close();
console.log('done');
