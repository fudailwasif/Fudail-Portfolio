import { mkdir } from 'node:fs/promises';
import { resolve } from 'node:path';
import { expect, test } from '@playwright/test';

async function openHome(page) {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Fudail builds software.' })).toBeVisible();
}

test('homepage shows the five selected projects in the approved order', async ({ page }) => {
  await openHome(page);
  const titles = await page.locator('.case-row h3').allTextContents();
  expect(titles.map(title => title.trim())).toEqual([
    'Zibbo Trading Terminal',
    'Project Raindance',
    'High Grade Inspection',
    'Rick OwensFrontend Recreation',
    'GitScout',
  ]);
  await expect(page.getByText('Different problems. Different systems. The same attention to detail.')).toBeVisible();
});

test('case-study routes support direct loads, refresh, and browser history', async ({ page }) => {
  await page.goto('/projects/zibbo');
  await expect(page.getByRole('heading', { name: 'Zibbo Trading Terminal' })).toBeVisible();
  await page.reload();
  await expect(page.getByRole('heading', { name: 'Zibbo Trading Terminal' })).toBeVisible();

  await page.getByRole('link', { name: /Next: Project Raindance/ }).click();
  await expect(page).toHaveURL(/\/projects\/raindance$/);
  await expect(page.getByRole('heading', { name: 'Project Raindance' })).toBeVisible();
  await page.locator('.case-study-header').getByRole('link', { name: /Selected work/ }).click();
  await expect(page).toHaveURL(/\/#work$/);
  await expect(page.getByRole('heading', { name: 'Fudail builds software.' })).toBeVisible();
  await page.goBack();
  await expect(page.getByRole('heading', { name: 'Project Raindance' })).toBeVisible();
  await page.goBack();
  await expect(page.getByRole('heading', { name: 'Zibbo Trading Terminal' })).toBeVisible();
});

test('unknown project slugs use the existing 404 experience', async ({ page }) => {
  await page.goto('/projects/not-a-project');
  await expect(page.getByRole('heading', { name: 'This page wandered off.' })).toBeVisible();
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, follow');
});

test('homepage and case-study routes have no uncaught browser or first-party request errors', async ({ page }) => {
  const pageErrors = [];
  const consoleErrors = [];
  const failedRequests = [];
  page.on('pageerror', error => pageErrors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') consoleErrors.push(message.text()); });
  page.on('requestfailed', request => {
    if (new URL(request.url()).origin === 'http://127.0.0.1:4173' && request.failure()?.errorText !== 'net::ERR_ABORTED') failedRequests.push(request.url());
  });
  await openHome(page);
  await page.goto('/projects/zibbo');
  await expect(page.getByRole('heading', { name: 'Zibbo Trading Terminal' })).toBeVisible();
  await page.goto('/projects/raindance');
  await expect(page.getByRole('heading', { name: 'Project Raindance' })).toBeVisible();
  expect(pageErrors).toEqual([]);
  expect(consoleErrors).toEqual([]);
  expect(failedRequests).toEqual([]);
});

test('mobile menu closes with Escape and restores access to the page', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await openHome(page);
  const dialog = page.locator('#mobile-navigation');
  await page.getByRole('button', { name: /Menu/ }).click();
  await expect(dialog).toBeVisible();
  await page.keyboard.press('Shift+Tab');
  await expect(dialog.getByRole('link', { name: /Contact/ })).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(dialog.getByRole('button', { name: 'Close menu' })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(dialog).not.toBeVisible();
  await expect(page.getByRole('button', { name: /Menu/ })).toHaveAttribute('aria-expanded', 'false');
});

test('reduced-motion preference skips the blocking introduction', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Fudail builds software.' })).toBeVisible();
  await expect(page.locator('.preloader')).toHaveCount(0);
  expect(await page.evaluate(() => matchMedia('(prefers-reduced-motion: reduce)').matches)).toBe(true);
});

test('copy-email action reports a successful clipboard copy', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await openHome(page);
  await page.getByRole('button', { name: 'Copy email' }).click();
  await expect(page.getByRole('status')).toContainText('Email copied to clipboard.');
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe('fudailwasif.dev@gmail.com');
});

test('homepage and case study fit the required viewport widths without page overflow', async ({ page }) => {
  await openHome(page);
  for (const [width, height] of [[1920, 1080], [1440, 900], [1024, 768], [768, 1024], [390, 844], [360, 800]]) {
    await page.setViewportSize({ width, height });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    expect(overflow, `homepage horizontal overflow at ${width}x${height}`).toBe(false);
  }
  await page.goto('/projects/raindance');
  for (const [width, height] of [[390, 844], [360, 800]]) {
    await page.setViewportSize({ width, height });
    await expect(page.getByRole('heading', { name: 'Project Raindance' })).toBeVisible();
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    expect(overflow, `Raindance horizontal overflow at ${width}x${height}`).toBe(false);
  }
});

test('intro runs once per session and is skipped on a return visit', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.preloader')).toBeVisible();
  await expect(page.locator('.preloader')).toHaveCount(0, { timeout: 8000 });
  await page.reload();
  await expect(page.getByRole('heading', { name: 'Fudail builds software.' })).toBeVisible();
  await expect(page.locator('.preloader')).toHaveCount(0);
});

test('capture local desktop, mobile, and case-study review screenshots', async ({ page }) => {
  const dir = resolve('docs/screenshots');
  await mkdir(dir, { recursive: true });
  await page.addInitScript(() => sessionStorage.setItem('fudail-portfolio-intro-complete', '1'));
  await page.setViewportSize({ width: 1440, height: 900 });
  await openHome(page);
  await page.screenshot({ path: resolve(dir, 'portfolio-desktop.png') });
  await page.getByRole('link', { name: 'Work', exact: true }).click();
  await expect(page.locator('#work .section-heading')).toBeInViewport();
  await page.waitForTimeout(1200);
  await page.screenshot({ path: resolve(dir, 'selected-work-desktop.png') });

  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Fudail builds software.' })).toBeVisible();
  await page.setViewportSize({ width: 390, height: 844 });
  await page.screenshot({ path: resolve(dir, 'portfolio-mobile.png') });
  await page.getByRole('button', { name: /Menu/ }).click();
  await page.locator('#mobile-navigation').getByRole('link', { name: /Work/ }).click();
  await expect(page.locator('#work .section-heading')).toBeInViewport();
  await page.waitForTimeout(1200);
  await page.screenshot({ path: resolve(dir, 'selected-work-mobile.png') });

  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/projects/zibbo');
  await expect(page.getByRole('heading', { name: 'Zibbo Trading Terminal' })).toBeVisible();
  await page.screenshot({ path: resolve(dir, 'zibbo-case-study.png') });
  for (const slug of ['raindance', 'high-grade', 'rick-owens', 'gitscout']) {
    await page.goto(`/projects/${slug}`);
    await expect(page.locator('.case-study-hero h1')).toBeVisible();
    await page.screenshot({ path: resolve(dir, `${slug}-case-study.png`) });
  }
});

test('project hover stays local and resets after pointer exit', async ({ page }) => {
  await openHome(page);
  const rows = page.locator('.case-row');
  const baseline = await rows.evaluateAll(items => items.map(item => getComputedStyle(item).opacity));
  for (let index = 0; index < 5; index++) {
    await rows.nth(index).getByRole('link', { name: /case study|Zibbo|Raindance|High Grade|Rick Owens|GitScout/ }).first().hover();
    await page.waitForTimeout(300);
    expect(await rows.evaluateAll(items => items.map(item => getComputedStyle(item).opacity))).toEqual(baseline);
  }
  await page.mouse.move(0, 0);
  await page.waitForTimeout(300);
  expect(await rows.evaluateAll(items => items.map(item => getComputedStyle(item).opacity))).toEqual(baseline);
  await rows.nth(1).getByRole('link', { name: 'Project Raindance' }).focus();
  await expect(rows.nth(1).getByRole('link', { name: 'Project Raindance' })).toBeFocused();
});

test('wheel scrolling and desktop and mobile anchors reach their destinations', async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem('fudail-portfolio-intro-complete', '1'));
  await openHome(page);
  const before = await page.evaluate(() => scrollY);
  await page.mouse.wheel(0, 610);
  await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(before + 100);
  await page.getByRole('link', { name: 'Work', exact: true }).click();
  await expect(page.locator('#work .section-heading')).toBeInViewport();
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await page.getByRole('button', { name: /Menu/ }).click();
  await page.locator('#mobile-navigation').getByRole('link', { name: /Work/ }).click();
  await expect(page.locator('#work .section-heading')).toBeInViewport();
});

test('all case studies show readable responsive diagrams and only verified media', async ({ page }) => {
  for (const slug of ['zibbo', 'raindance', 'high-grade', 'rick-owens', 'gitscout']) {
    await page.goto(`/projects/${slug}`);
    await expect(page.locator('.case-study-hero h1')).toBeVisible();
    await expect(page.locator('.architecture-layer').first()).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)).toBe(false);
    const gallery = page.locator('.project-media-gallery');
    await expect(gallery).toHaveCount(1);
    if (await gallery.count()) {
      await expect(gallery.locator('video')).toHaveCount(1);
      await gallery.getByRole('button', { name: 'Next media' }).click();
      if (slug === 'raindance') {
        await expect(gallery.locator('video')).toHaveCount(1);
        await gallery.getByRole('button', { name: 'Next media' }).click();
      }
      const image = gallery.locator('img');
      await expect(image).toHaveCount(1);
      expect(await image.evaluate(img => img.complete && img.naturalWidth > 0)).toBe(true);
    }
    await page.setViewportSize({ width: 390, height: 844 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)).toBe(false);
    expect(await page.locator('.architecture-layers').evaluate(el => getComputedStyle(el).gridTemplateColumns.split(' ').length)).toBe(1);
    await page.setViewportSize({ width: 1440, height: 900 });
  }
});

test('static content remains visible when the application module fails', async ({ page }) => {
  await page.route(/\/assets\/index-[^/]+\.js$/, route => route.abort());
  await page.goto('/');
  await expect(page.locator('#seo-fallback h1')).toBeVisible();
  expect(await page.locator('#seo-fallback h1').evaluate(el => getComputedStyle(el).display)).not.toBe('none');
});

test('fresh and repeat loads always reveal the homepage', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.preloader')).toHaveCount(0, { timeout: 5000 });
  await expect(page.getByRole('heading', { name: 'Fudail builds software.' })).toBeVisible();
  await page.reload();
  await expect(page.getByRole('heading', { name: 'Fudail builds software.' })).toBeVisible();
  await expect(page.locator('.preloader')).toHaveCount(0);
});

test('case-study wheel scrolling progresses smoothly on direct and linked routes', async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem('fudail-portfolio-intro-complete', '1'));
  await page.goto('/projects/gitscout');
  await expect(page.locator('.case-study-hero h1')).toBeVisible();
  await expect.poll(() => page.evaluate(() => document.documentElement.classList.contains('lenis'))).toBe(true);
  await page.mouse.wheel(0, 720);
  await page.waitForTimeout(70);
  const early = await page.evaluate(() => scrollY);
  await page.waitForTimeout(220);
  const middle = await page.evaluate(() => scrollY);
  await page.waitForTimeout(550);
  const settled = await page.evaluate(() => scrollY);
  expect(early).toBeGreaterThan(0);
  expect(early).toBeLessThan(720);
  expect(middle).toBeGreaterThan(early);
  expect(settled).toBeGreaterThan(middle);
  expect(settled).toBeGreaterThan(680);
  await page.locator('.case-study-header').getByRole('link', { name: /Selected work/ }).click();
  await expect(page.locator('#work .section-heading')).toBeInViewport();
  await page.locator('#gitscout').getByRole('link', { name: 'View case study' }).click();
  await expect(page.locator('.case-study-hero h1')).toHaveText('GitScout');
  await expect.poll(() => page.evaluate(() => document.documentElement.classList.contains('lenis'))).toBe(true);
  await page.goBack();
  await expect(page.locator('#work .section-heading')).toBeInViewport();
  await page.goForward();
  await expect(page.locator('.case-study-hero h1')).toHaveText('GitScout');
});

test('gallery controls, rapid navigation, keyboard and dimensions remain stable', async ({ page }) => {
  await page.goto('/projects/high-grade');
  const gallery = page.locator('.project-media-gallery');
  await expect(gallery.getByText('Product experience')).toBeVisible();
  await expect(gallery.locator('video')).toHaveCount(1);
  const size = await gallery.locator('.project-media-viewport').boundingBox();
  await gallery.getByRole('button', { name: 'Next media' }).click();
  await expect(gallery.locator('.project-media-controls')).toContainText('02 / 02');
  await expect(gallery.locator('img')).toHaveCount(1);
  await gallery.getByRole('button', { name: 'Previous media' }).click();
  await expect(gallery.locator('.project-media-controls')).toContainText('01 / 02');
  await gallery.getByRole('button', { name: 'Next media' }).click();
  await gallery.getByRole('button', { name: 'Next media' }).click();
  await gallery.getByRole('button', { name: 'Next media' }).click();
  await page.waitForTimeout(650);
  await expect(gallery.locator('.project-media-controls')).toContainText('02 / 02');
  await gallery.locator('.project-media-viewport').focus();
  await page.keyboard.press('ArrowLeft');
  await expect(gallery.locator('.project-media-controls')).toContainText('01 / 02');
  const after = await gallery.locator('.project-media-viewport').boundingBox();
  expect(after.width).toBe(size.width);
  expect(after.height).toBe(size.height);
});

test('gallery pauses inactive video and confines hover motion to the media frame', async ({ page }) => {
  await page.goto('/projects/gitscout');
  const gallery = page.locator('.project-media-gallery');
  const video = gallery.locator('video');
  await video.evaluate(el => { const pause = el.pause.bind(el); window.galleryPauseCount = 0; el.pause = () => { window.galleryPauseCount++; return pause(); }; });
  const frame = gallery.locator('.project-media-frame[data-type="video"]');
  await frame.hover();
  await page.waitForTimeout(650);
  const hover = await frame.evaluate(el => getComputedStyle(el).transform);
  expect(hover).not.toBe('none');
  await gallery.locator('.project-media-heading').hover();
  await page.waitForTimeout(650);
  const rest = await frame.evaluate(el => getComputedStyle(el).transform);
  expect(['none', 'matrix(1, 0, 0, 1, 0, 0)']).toContain(rest);
  await gallery.getByRole('button', { name: 'Next media' }).click();
  expect(await page.evaluate(() => window.galleryPauseCount)).toBeGreaterThan(0);
});

test('gallery respects reduced motion and fits mobile', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/projects/gitscout');
  const gallery = page.locator('.project-media-gallery');
  await expect(gallery.locator('video')).toHaveCount(1);
  await gallery.locator('.project-media-frame').hover();
  expect(await gallery.locator('.project-media-frame').evaluate(el => getComputedStyle(el).transform)).toBe('none');
  await gallery.getByRole('button', { name: 'Next media' }).click();
  await expect(gallery.locator('img')).toHaveCount(1);
  expect(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)).toBe(false);
});

test('touch swipe advances the mobile gallery', async ({ browser }) => {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  const page = await context.newPage();
  await page.goto('/projects/gitscout');
  const viewport = page.locator('.project-media-viewport');
  await viewport.scrollIntoViewIfNeeded();
  const box = await viewport.boundingBox();
  const y = box.y + box.height * 0.4;
  const session = await context.newCDPSession(page);
  await session.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: box.x + box.width * 0.75, y }] });
  await session.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: box.x + box.width * 0.2, y }] });
  await session.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await expect(page.locator('.project-media-controls')).toContainText('02 / 02');
  await context.close();
});
