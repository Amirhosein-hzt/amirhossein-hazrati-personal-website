import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { mkdir } from 'node:fs/promises';

const sizes = [[1920, 1080], [1440, 900], [1280, 720], [1024, 768], [768, 1024], [430, 932], [390, 844], [320, 700], [667, 375]] as const;
const hashTargets = ['top', 'profile', 'experience', 'engineering', 'expertise', 'contact'];
const evidence = 'artifacts/screenshots';
const pdfPath = '/Amirhossein-Hazrati-CV.pdf';

test.beforeAll(async () => { await mkdir(evidence, { recursive: true }); });

for (const [width, height] of sizes) {
  test(`production layout at ${width} × ${height}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    const errors: string[] = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
    page.on('requestfailed', request => errors.push(request.url()));
    page.on('response', response => { if (response.status() >= 400) errors.push(response.url()); });
    page.on('request', request => {
      if (!request.url().startsWith('http://127.0.0.1:4322/')) errors.push(`External request: ${request.url()}`);
    });

    expect((await page.goto('/'))?.ok()).toBe(true);
    await page.evaluate(() => document.fonts.ready);
    await expect(page).toHaveTitle('Amirhossein Hazrati — Full-Stack Software Engineer');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Amirhossein Hazrati');
    await expect(page.getByRole('main').locator('section')).toHaveCount(6);
    await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', 'https://amirhoseinhazrati.ir/');
    await expect(page.locator('meta[name=description]')).toHaveAttribute('content', /enterprise financial systems/);
    for (const id of hashTargets) await expect(page.locator(`[id="${id}"]`)).toHaveCount(1);

    const layout = await page.evaluate(() => {
      const w = document.documentElement.clientWidth;
      const name = document.querySelector('h1')!;
      const range = document.createRange();
      range.selectNodeContents(name);
      const nodes = [...document.querySelectorAll('.header-inner a, .header-inner summary')].filter(el => el.getClientRects().length);
      return {
        noScroll: document.documentElement.scrollWidth === w,
        nameFits: [...range.getClientRects()].every(r => r.left >= 0 && r.right <= w),
        navFits: nodes.every(el => {
          const r = el.getBoundingClientRect();
          return r.left >= 0 && r.right <= w && r.height >= 44;
        }),
        portraitLoaded: (document.querySelector('.portrait img') as HTMLImageElement).naturalWidth === 800,
      };
    });
    expect(layout).toEqual({ noScroll: true, nameFits: true, navFits: true, portraitLoaded: true });

    if ((width === 1440 || width === 390 || width === 1280)) {
      await page.screenshot({ path: `${evidence}/${width === 390 ? 'mobile' : 'desktop'}-hero-${width}.png`, animations: 'disabled' });
    }
    for (const id of hashTargets.slice(1)) {
      await page.evaluate(id => document.getElementById(id)!.scrollIntoView(), id);
      await expect(page.locator(`#${id} h2`)).toBeVisible();
    }
    await page.waitForLoadState('networkidle');
    expect(errors).toEqual([]);
  });
}

test('PDF download, OG asset and public contact links', async ({ page, request }) => {
  const response = await request.get(pdfPath);
  expect(response.ok()).toBe(true);
  expect(response.headers()['content-type']).toContain('application/pdf');
  expect((await response.body()).subarray(0, 5).toString()).toBe('%PDF-');
  expect((await request.get('/og-image.png')).ok()).toBe(true);
  await page.goto('/');
  const download = page.waitForEvent('download');
  await page.locator('.hero').getByRole('link', { name: 'Download CV' }).click();
  expect((await download).suggestedFilename()).toBe('Amirhossein-Hazrati-CV.pdf');
  await expect(page.getByRole('link', { name: 'Email me' })).toHaveAttribute('href', 'mailto:amirhosein.hzti@gmail.com');
  await expect(page.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute('href', 'https://www.linkedin.com/in/amirhosein-hazrati');
});

test('desktop keyboard, deep links, resizing, history and live reduced motion', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/#engineering');
  await expect(page.locator('.desktop-nav a[href="#engineering"]')).toHaveAttribute('aria-current', 'location');
  await expect.poll(() => page.locator('#engineering').evaluate(el => el.getBoundingClientRect().top)).toBeGreaterThanOrEqual(72);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect.poll(() => page.locator('.timeline').evaluate(el => getComputedStyle(el).getPropertyValue('--rail-progress').trim())).toBe('1');
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.locator('.desktop-nav').getByRole('link', { name: 'Experience' }).click();
  await expect(page).toHaveURL(/#experience$/);
  await page.goBack();
  await expect(page).toHaveURL(/#engineering$/);
  await page.goForward();
  await expect(page).toHaveURL(/#experience$/);
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(page.locator('.mobile-nav summary')).toBeVisible();
  await page.setViewportSize({ width: 1440, height: 900 });
  await expect(page.locator('.desktop-nav')).toBeVisible();
  await page.getByRole('link', { name: 'Back to top' }).click();
  await expect(page).toHaveURL(/#top$/);
  await page.goto('/');
  await page.keyboard.press('Tab');
  const skip = page.getByRole('link', { name: 'Skip to content' });
  await expect(skip).toBeFocused();
  expect(await skip.evaluate(el => getComputedStyle(el).outlineStyle)).toBe('solid');
  await page.keyboard.press('Enter');
  await expect(page.locator('main')).toBeFocused();
  await expect.poll(() => page.locator('main').evaluate(el => el.getBoundingClientRect().top)).toBeGreaterThanOrEqual(72);
});

test('native scroll draws and reverses the career rail across layouts', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  const rail = page.locator('.timeline');
  const progress = () => rail.evaluate(el => Number(getComputedStyle(el).getPropertyValue('--rail-progress')));
  await expect.poll(progress).toBeLessThan(.2);
  await rail.evaluate(el => window.scrollTo(0, window.scrollY + el.getBoundingClientRect().top - 710));
  await page.mouse.wheel(0, 170);
  await expect.poll(progress).toBeGreaterThan(.2);
  expect(await progress()).toBeLessThan(.95);
  await page.screenshot({ path: `${evidence}/desktop-experience-mid-scroll.png` });
  await page.mouse.wheel(0, 500);
  await expect.poll(progress).toBeGreaterThan(.97);
  await page.screenshot({ path: `${evidence}/desktop-experience-rail.png` });
  await page.setViewportSize({ width: 390, height: 844 });
  await rail.evaluate(el => scrollBy(0, el.getBoundingClientRect().top - innerHeight * .74));
  await expect.poll(progress).toBeGreaterThan(.1);
  await expect.poll(progress).toBeLessThan(.8);
  await page.evaluate(() => scrollTo(0, 0));
  await expect.poll(progress).toBe(0);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect.poll(progress).toBe(1);
});

test('engineering connectors follow scroll in both directions and restore with reduced motion', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  const matrix = page.locator('.decision-slot');
  const lastRow = matrix.locator('.matrix-row').last();
  const connector = () => lastRow.evaluate(el => Number(getComputedStyle(el).getPropertyValue('--connector-progress') || 1));
  await expect.poll(() => page.locator('.timeline').evaluate(el => el.hasAttribute('data-progressive'))).toBe(true);
  const positionMatrix = (fraction: number) => matrix.evaluate((el, fraction) => {
    scrollBy(0, el.getBoundingClientRect().top - innerHeight * fraction);
  }, fraction);
  await positionMatrix(.57);
  await expect.poll(connector).toBeGreaterThan(.05);
  await expect.poll(connector).toBeLessThan(.95);
  await page.screenshot({ path: `${evidence}/desktop-matrix-mid-reveal.png` });
  await positionMatrix(.3);
  await expect.poll(connector).toBe(1);
  await positionMatrix(.7);
  await expect.poll(connector).toBeLessThan(.4);
  await expect(lastRow).toBeVisible();
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect.poll(() => lastRow.evaluate(el => (el as HTMLElement).style.getPropertyValue('--connector-progress'))).toBe('');
  await expect(lastRow).toBeVisible();
});

test('mobile menu keyboard dismissal, anchor focus and native disclosure', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const summary = page.locator('.mobile-nav summary');
  await summary.focus();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('navigation', { name: 'Mobile navigation' })).toBeVisible();
  await page.screenshot({ path: `${evidence}/mobile-menu-open.png` });
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Profile' })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(summary).toBeFocused();
  await expect(page.locator('.mobile-nav')).not.toHaveAttribute('open');
  await summary.click();
  await page.getByRole('link', { name: 'Engineering', exact: true }).click();
  await expect(page).toHaveURL(/#engineering$/);
  await expect(page.locator('.mobile-nav')).not.toHaveAttribute('open');
  await expect(page.locator('#engineering')).toBeFocused();
  await expect.poll(() => page.locator('#engineering').evaluate(el => el.getBoundingClientRect().top)).toBeGreaterThanOrEqual(64);
  const disclosure = page.getByText('Explore the engineering decision', { exact: true });
  await disclosure.focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('.decision-details p')).toBeVisible();
  await page.keyboard.press('Space');
  await expect(page.locator('.decision-details p')).toBeHidden();
});

test('no JavaScript preserves mobile navigation, content and native disclosure', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 320, height: 700 } });
  const page = await context.newPage();
  await page.goto('/');
  await page.locator('.mobile-nav summary').click();
  await page.getByRole('link', { name: 'Engineering', exact: true }).click();
  await expect(page).toHaveURL(/#engineering$/);
  await page.locator('.mobile-nav summary').click();
  await page.getByText('Explore the engineering decision', { exact: true }).click();
  await expect(page.locator('.decision-details p')).toBeVisible();
  await context.close();
});

test('accessibility and settled visual evidence', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.evaluate(() => document.fonts.ready);
  const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
  expect(results.violations).toEqual([]);
  await page.screenshot({ path: `${evidence}/desktop-full-page.png`, fullPage: true });
  await page.screenshot({ path: `${evidence}/desktop-reduced-motion.png` });
  for (const id of ['profile', 'experience', 'expertise', 'contact']) {
    await page.locator(`#${id}`).evaluate(el => el.scrollIntoView());
    await page.screenshot({ path: `${evidence}/desktop-${id}.png` });
  }
  await page.locator('#engineering').evaluate(el => {
    scrollTo(0, scrollY + el.getBoundingClientRect().top - innerHeight * .32);
  });
  await page.screenshot({ path: `${evidence}/desktop-engineering-boundary.png` });
  await page.locator('.feature').evaluate(el => el.scrollIntoView());
  await page.screenshot({ path: `${evidence}/desktop-engineering-feature.png` });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.screenshot({ path: `${evidence}/mobile-full-page.png`, fullPage: true });
  await page.locator('.decision').evaluate(el => el.scrollIntoView());
  await page.screenshot({ path: `${evidence}/mobile-engineering-matrix.png` });
  await page.locator('.mobile-nav summary').click();
  const mobileResults = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
  expect(mobileResults.violations).toEqual([]);
});
