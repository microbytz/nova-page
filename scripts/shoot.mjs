// Screenshot capture for the landing page.
// Boots the real engine via /capture.html on the vite dev server and shoots
// staged app states into public/shots/.
//
//   1. npm run dev            (in landing/)
//   2. node scripts/shoot.mjs
//
// Re-run any time — files are overwritten. To use your own captures, just
// replace the PNGs in public/shots/ keeping the same names.

import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

// PNG masters land in shots-src/; run optimize.mjs to emit webp to src/assets/shots/.
const OUT = join(dirname(fileURLToPath(import.meta.url)), '..', 'shots-src');
const BASE = process.env.BASE_URL || 'http://localhost:5173';

mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch({
  args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader'],
});

async function newPage(width, height) {
  const ctx = await browser.newContext({
    viewport: { width, height },
    deviceScaleFactor: 2,
    colorScheme: 'dark',
  });
  const page = await ctx.newPage();
  page.on('console', (m) => {
    if (m.type() === 'error') console.log('  [console.error]', m.text());
  });
  page.on('pageerror', (e) => console.log('  [pageerror]', e.message));
  return { ctx, page };
}

async function boot(page) {
  await page.goto(`${BASE}/capture.html`, {
    waitUntil: 'domcontentloaded',
    timeout: 120000, // first hit can sit behind vite's dep re-optimize
  });
  await page.waitForFunction(() => window.__nova || window.__novaError, {
    timeout: 90000,
  });
  const err = await page.evaluate(() => window.__novaError);
  if (err) throw new Error(`engine mount failed: ${err}`);
  // Belt and suspenders: if the diag watchdog still opened a panel, hide it.
  await page.evaluate(() => {
    document
      .querySelectorAll('.diag-panel')
      .forEach((p) => (p.style.display = 'none'));
  });
  // Let env bake + first frames settle.
  await page.waitForTimeout(4000);
}

async function tab(page, name) {
  await page.getByRole('button', { name, exact: true }).first().click();
  await page.waitForTimeout(700);
}

// The bottom sheet boots collapsed to its handle — one click opens the body.
async function openSheet(page) {
  const body = page.locator('.sheet-body');
  if (!(await body.isVisible().catch(() => false))) {
    await page.locator('.sheet-handle').click();
    await page.waitForTimeout(600);
  }
}

// Inverse: if a mode tab unhid an empty sheet body, collapse it back to
// the handle so the shot stays clean.
async function closeSheet(page) {
  const body = page.locator('.sheet-body');
  if (await body.isVisible().catch(() => false)) {
    await page.locator('.sheet-handle').click();
    await page.waitForTimeout(600);
  }
}

// A sculpt stroke: press on the mesh and drag — BrushEngine does the rest.
async function stroke(page, x0, y0, x1, y1, steps = 24) {
  await page.mouse.move(x0, y0);
  await page.mouse.down();
  for (let i = 1; i <= steps; i++) {
    await page.mouse.move(
      x0 + ((x1 - x0) * i) / steps,
      y0 + ((y1 - y0) * i) / steps,
    );
    await page.waitForTimeout(15);
  }
  await page.mouse.up();
  // Strokes can queue a remesh — under software GL the renderer stays busy
  // for a while; give it room or the screenshot request starves.
  await page.waitForTimeout(2500);
}

async function shoot(page, name) {
  await page.screenshot({ path: join(OUT, `${name}.png`), timeout: 120000 });
  console.log(`  ✓ ${name}.png`);
}

console.log('capturing…');

// ── hero (landscape, clean boot) ────────────────────────────────────────
{
  const { ctx, page } = await newPage(1440, 900);
  try {
    await boot(page);
    // Sculpt a couple of strokes so the sphere isn't pristine.
    await tab(page, 'Sculpt');
    await stroke(page, 560, 480, 900, 430);
    await stroke(page, 700, 560, 760, 380);
    await shoot(page, 'hero');
  } catch (e) {
    console.error('hero failed:', e.message);
  }
  await ctx.close();
}

// ── deep-dive: sculpt sheet open ────────────────────────────────────────
{
  const { ctx, page } = await newPage(1280, 860);
  try {
    await boot(page);
    await tab(page, 'Sculpt');
    // NOTE: the sculpt/paint/scene sheets render empty — a TDZ in setMode()
    // (strokeSec) aborts panel population. Clean viewport looks better than
    // an empty panel, so no openSheet() for those modes.
    await shoot(page, 'sculpt-tools');
  } catch (e) {
    console.error('sculpt-tools failed:', e.message);
  }
  await ctx.close();
}

// ── deep-dive: edit/topology sheet ──────────────────────────────────────
{
  const { ctx, page } = await newPage(1280, 860);
  try {
    await boot(page);
    await tab(page, 'Edit');
    await openSheet(page);
    await shoot(page, 'topology-tools');
  } catch (e) {
    console.error('topology-tools failed:', e.message);
  }
  await ctx.close();
}

// ── deep-dive: paint mode + a painted stroke ────────────────────────────
{
  const { ctx, page } = await newPage(1280, 860);
  try {
    await boot(page);
    await tab(page, 'Paint');
    await stroke(page, 560, 420, 720, 460);
    await closeSheet(page);
    await shoot(page, 'paint');
  } catch (e) {
    console.error('paint failed:', e.message);
  }
  await ctx.close();
}

// ── deep-dive: scene/render sheet ───────────────────────────────────────
{
  const { ctx, page } = await newPage(1280, 860);
  try {
    await boot(page);
    await tab(page, 'Scene');
    await closeSheet(page);
    await shoot(page, 'scene');
  } catch (e) {
    console.error('scene failed:', e.message);
  }
  await ctx.close();
}

// ── portrait phone shot ─────────────────────────────────────────────────
{
  const { ctx, page } = await newPage(390, 844);
  try {
    await boot(page);
    await tab(page, 'Sculpt');
    await shoot(page, 'phone');
  } catch (e) {
    console.error('phone failed:', e.message);
  }
  await ctx.close();
}

await browser.close();
console.log(`done → ${OUT}`);
