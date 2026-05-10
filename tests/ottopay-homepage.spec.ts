import { test, expect } from '@playwright/test';
import { POManager } from '../helper/POManager';

const BASE_URL = 'https://ottopay.id';
const LOAD_TIMEOUT = 60000;

test.describe('OttoPay Homepage — SIT', () => {
  let pm: POManager;

  test.beforeEach(async ({ page }) => {
    pm = new POManager(page);
    await pm.getHomepageHelper().navigate(BASE_URL);
  });

  // TC-SIT-HP-001: Hero Banner Visibility
  test('TC-SIT-HP-001: Hero banner should be visible on homepage', async () => {
    const homepage = pm.getHomepageHelper();
    const isVisible = await homepage.isHeroBannerVisible();
    expect(isVisible, 'Hero banner section should be visible').toBeTruthy();
  });

  // TC-SIT-HP-001b: Page headings contain OttoPay branding
  test('TC-SIT-HP-001b: Page should display OttoPay branded headings', async () => {
    const homepage = pm.getHomepageHelper();
    const headings = await homepage.getPageHeadings();
    console.log('Headings found:', headings);
    expect(headings.length, 'Page should have at least one heading').toBeGreaterThan(0);
    const hasOttoPayBranding = headings.some(h =>
      /mitra|ottopay|solusi|umkm|bisnis/i.test(h)
    );
    expect(hasOttoPayBranding, `Expected OttoPay-related headings, found: ${headings.join(', ')}`).toBeTruthy();
  });

  // TC-SIT-HP-002: PRD-specified CTA "Daftar Menjadi Mitra"
  // NOTE: This test documents a GAP between PRD and implementation
  test('TC-SIT-HP-002: [GAP] CTA "Daftar Menjadi Mitra" button per PRD requirement', async () => {
    const homepage = pm.getHomepageHelper();
    const found = await homepage.isDaftarMitraButtonVisible();
    // This is a documented PRD gap: current site uses "HUBUNGI KAMI" instead
    if (!found) {
      console.warn('[BUG-001] PRD requires "Daftar Menjadi Mitra" CTA but it is NOT found on the page.');
      console.warn('Current CTA on page: "HUBUNGI KAMI" — does not match PRD specification.');
    }
    expect(found, '[BUG-001] CTA button "Daftar Menjadi Mitra" is missing — PRD requirement not met').toBeTruthy();
  });

  // TC-SIT-HP-002b: Actual CTA button on page ("HUBUNGI KAMI") is visible
  test('TC-SIT-HP-002b: Actual CTA button (HUBUNGI KAMI) should be visible and clickable', async ({ page }) => {
    const homepage = pm.getHomepageHelper();
    const isVisible = await homepage.isCtaButtonVisible();
    expect(isVisible, 'Primary CTA button should be visible on page').toBeTruthy();

    if (isVisible) {
      const text = await homepage.getCtaButtonText();
      console.log(`CTA button found with text: "${text.trim()}"`);
      await expect(homepage.ctaButton).toBeEnabled();
    }
  });

  // TC-SIT-HP-003: Page Load Performance
  // NOTE: This test documents a performance BUG (page loads > 3s)
  test('TC-SIT-HP-003: [BUG] Homepage load time vs PRD requirement of < 3 seconds', async ({ page }) => {
    const start = Date.now();
    await page.goto(BASE_URL, { waitUntil: 'load', timeout: LOAD_TIMEOUT });
    const elapsed = Date.now() - start;
    console.log(`[PERFORMANCE] Page load time: ${elapsed}ms (PRD requirement: < 3000ms)`);

    if (elapsed >= 3000) {
      console.warn(`[BUG-002] Page load time ${elapsed}ms EXCEEDS PRD requirement of 3000ms`);
    }
    expect(elapsed, `[BUG-002] Page load ${elapsed}ms exceeds PRD requirement of < 3000ms`).toBeLessThan(3000);
  });

  // TC-SIT-HP-004: Responsive Desktop
  test('TC-SIT-HP-004: Homepage should display correctly on desktop 1920x1080', async ({ page }) => {
    await page.setViewportSize({ width: 1920, height: 1080 });
    await pm.getHomepageHelper().navigate(BASE_URL);
    const homepage = pm.getHomepageHelper();

    expect(await homepage.isHeroBannerVisible(), 'Hero banner visible on desktop 1920x1080').toBeTruthy();
    expect(await homepage.hasNoHorizontalScroll(), 'No horizontal scroll on desktop').toBeTruthy();
  });

  // TC-SIT-HP-005: Responsive Mobile
  test('TC-SIT-HP-005: Homepage should display correctly on mobile 375x667', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await pm.getHomepageHelper().navigate(BASE_URL);
    const homepage = pm.getHomepageHelper();

    expect(await homepage.isHeroBannerVisible(), 'Hero banner visible on mobile').toBeTruthy();
    expect(await homepage.hasNoHorizontalScroll(), 'No horizontal scroll on mobile').toBeTruthy();
  });
});

test.describe('OttoPay Homepage — Negative & Smoke Tests', () => {
  // TC-SIT-HP-006: Page should not crash on slow network
  test('TC-SIT-HP-006: Homepage should not crash on slow network', async ({ page, context }) => {
    await context.route('**/*', async (route) => {
      await new Promise(res => setTimeout(res, 100));
      await route.continue();
    });

    let loadError = false;
    page.on('pageerror', () => { loadError = true; });

    try {
      await page.goto(BASE_URL, { waitUntil: 'domcontentloaded', timeout: 60000 });
    } catch {
      loadError = true;
    }

    expect(loadError, 'Page should not produce JavaScript errors even on slow network').toBeFalsy();
  });

  // TC-SIT-HP-007: Page title exists
  test('TC-SIT-HP-007: Homepage should have a valid page title', async ({ page }) => {
    await page.goto(BASE_URL, { waitUntil: 'domcontentloaded', timeout: LOAD_TIMEOUT });
    const title = await page.title();
    console.log(`Page title: "${title}"`);
    expect(title.trim().length, 'Page should have a non-empty title').toBeGreaterThan(0);
    expect(title, 'Title should reference OttoPay').toMatch(/ottopay/i);
  });

  // TC-SIT-HP-008: No broken images
  test('TC-SIT-HP-008: Homepage should not have broken images', async ({ page }) => {
    await page.goto(BASE_URL, { waitUntil: 'networkidle', timeout: LOAD_TIMEOUT });

    const brokenImages = await page.evaluate(() => {
      const imgs = Array.from(document.querySelectorAll('img'));
      return imgs
        .filter(img => !img.complete || img.naturalWidth === 0)
        .map(img => img.src);
    });

    if (brokenImages.length > 0) {
      console.warn(`[BUG-003] Found ${brokenImages.length} broken image(s):`, brokenImages);
    }
    // Documented as BUG-003: certification logos (PCI, Kominfo, BI, ASPI) return broken images
    expect(brokenImages.length, `[BUG-003] ${brokenImages.length} broken image(s) found on homepage`).toBe(0);
  });
});
