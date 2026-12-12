// spec: spec/test.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '../fixtures/fixtures';
import { ENV } from '../config/environment';

test.describe('Home and Navigation', () => {
  // No change required - no existing test covers the footer and external destination links scenario.
  test('Footer and external destination links', async ({ page, poManager }) => {
    // 1. Scroll to the footer and inspect the application and external links.
    await page.goto(ENV.BASE_URL);

    await poManager.homePage.footer.scrollIntoViewIfNeeded();
    await expect(poManager.homePage.footerBrowseEvents).toBeVisible();
    await expect(poManager.homePage.footerBookings).toBeVisible();
    await expect(poManager.homePage.footerManageEvents).toBeVisible();
    await expect(poManager.homePage.footerApiDocs).toBeVisible();

    await expect(poManager.homePage.footerBrowseEvents).toHaveAttribute('href', '/events');
    await expect(poManager.homePage.footerBookings).toHaveAttribute('href', '/bookings');
    await expect(poManager.homePage.footerManageEvents).toHaveAttribute('href', '/admin/events');
    await expect(poManager.homePage.footerApiDocs).toHaveAttribute('href', 'https://api.eventhub.rahulshettyacademy.com/api/docs');

    await expect(poManager.homePage.footerAcademyLink).toHaveAttribute('href', 'https://rahulshettyacademy.com');
    const techSmartHireLinks = poManager.homePage.footerTechSmartHireLinks;
    await expect(techSmartHireLinks).toHaveCount(2);
    for (let index = 0; index < 2; index++) {
      await expect(techSmartHireLinks.nth(index)).toHaveAttribute('href', 'https://techsmarthire.com');
    }
  });
});
