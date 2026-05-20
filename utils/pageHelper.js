/**
 * Shared page utilities for handling Cloudflare challenges and page load states.
 *
 * Hamro Patro uses Cloudflare managed challenges that auto-complete but require
 * the browser to wait for the verification to finish before actual site content
 * is available. These helpers ensure tests wait for real content instead of
 * asserting against the Cloudflare interstitial.
 */

/**
 * Wait for the actual site content to appear after a Cloudflare challenge.
 * Returns immediately when real site elements are already present.
 *
 * @param {import('@playwright/test').Page} page
 * @param {number} [timeout=15000] max wait in ms
 */
export async function waitForSiteReady(page, timeout = 15000) {
  try {
    await page
      .locator(
        [
          'select[name="year"]',
          'input[placeholder="Search events"]',
          'a[href="/remit"]',
          'a[href="/news"]',
          'h1:has-text("Nepali Calendar")',
        ].join(', '),
      )
      .first()
      .waitFor({ state: 'attached', timeout });
  } catch {
    // Proceed — individual assertions will surface real problems.
  }
}
