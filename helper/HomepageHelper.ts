import { Page, Locator, expect } from '@playwright/test';

export class HomepageHelper {
  readonly page: Page;
  readonly heroBanner: Locator;
  readonly ctaButton: Locator;
  readonly ctaDaftarMitra: Locator;

  constructor(page: Page) {
    this.page = page;
    // Hero banner — OttoPay uses Elementor. Section index 1 is visibility:hidden (slider animation),
    // index 2 (data-id=77b554d) is the first visible content section with headings.
    this.heroBanner = page.locator('section.elementor-top-section').nth(2);
    // Primary CTA on the actual page is "HUBUNGI KAMI"
    this.ctaButton = page.locator('a.elementor-button, .elementor-button-link').filter({ hasText: /hubungi kami|daftar|register|mitra umkm|mitra bisnis/i }).first();
    // PRD-specified CTA — may not exist (gap finding)
    this.ctaDaftarMitra = page.locator('a, button').filter({ hasText: /daftar menjadi mitra/i }).first();
  }

  async navigate(url: string) {
    await this.page.goto(url, { waitUntil: 'load', timeout: 60000 });
  }

  async getPageLoadTime(): Promise<number> {
    return await this.page.evaluate(() => {
      const nav = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
      return nav ? nav.loadEventEnd - nav.startTime : performance.now();
    });
  }

  async isHeroBannerVisible(): Promise<boolean> {
    try {
      await this.heroBanner.waitFor({ state: 'visible', timeout: 15000 });
      return true;
    } catch {
      return false;
    }
  }

  async isCtaButtonVisible(): Promise<boolean> {
    try {
      await this.ctaButton.waitFor({ state: 'visible', timeout: 10000 });
      return true;
    } catch {
      return false;
    }
  }

  async isDaftarMitraButtonVisible(): Promise<boolean> {
    try {
      await this.ctaDaftarMitra.waitFor({ state: 'visible', timeout: 5000 });
      return true;
    } catch {
      return false;
    }
  }

  async getCtaButtonText(): Promise<string> {
    return (await this.ctaButton.textContent()) ?? '';
  }

  async clickCtaButton(): Promise<void> {
    await this.ctaButton.click();
  }

  async getHeroBannerText(): Promise<string> {
    return (await this.heroBanner.textContent()) ?? '';
  }

  async getPageHeadings(): Promise<string[]> {
    const headings = await this.page.locator('h1, h2').allTextContents();
    return headings.map(h => h.trim()).filter(h => h.length > 0);
  }

  async hasNoHorizontalScroll(): Promise<boolean> {
    return await this.page.evaluate(() => {
      return document.documentElement.scrollWidth <= document.documentElement.clientWidth;
    });
  }

  async getPageTitle(): Promise<string> {
    return await this.page.title();
  }
}
