// spec: spec/test.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '../fixtures/fixtures';
import { ENV } from '../config/environment';

test.describe('Home and Navigation', () => {
  // No change required - no existing test covers the footer and external destination links scenario.
  test('Footer and external destination links', async ({ page, homePage }) => {
    // 1. Scroll to the footer and inspect the application and external links.
    await page.goto(ENV.BASE_URL);

    await homePage.footer.scrollIntoViewIfNeeded();
    await expect(homePage.footerBrowseEvents).toBeVisible();
    await expect(homePage.footerBookings).toBeVisible();
    await expect(homePage.footerManageEvents).toBeVisible();
    await expect(homePage.footerApiDocs).toBeVisible();

    await expect(homePage.footerBrowseEvents).toHaveAttribute('href', '/events');
    await expect(homePage.footerBookings).toHaveAttribute('href', '/bookings');
    await expect(homePage.footerManageEvents).toHaveAttribute('href', '/admin/events');
    await expect(homePage.footerApiDocs).toHaveAttribute('href', 'https://api.eventhub.rahulshettyacademy.com/api/docs');

    await expect(homePage.footerAcademyLink).toHaveAttribute('href', 'https://rahulshettyacademy.com');
    const techSmartHireLinks = homePage.footerTechSmartHireLinks;
    await expect(techSmartHireLinks).toHaveCount(2);
    for (let index = 0; index < 2; index++) {
      await expect(techSmartHireLinks.nth(index)).toHaveAttribute('href', 'https://techsmarthire.com');
    }
  });
});
