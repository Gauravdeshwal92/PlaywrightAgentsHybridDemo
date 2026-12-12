// spec: spec/test.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '../fixtures/fixtures';
import { ENV } from '../config/environment';

test.describe('Home and Navigation', () => {
  // No change required - no existing test covers the verified authenticated home page and primary navigation scenario.
  test('Verified authenticated home page and primary navigation', async ({ page, poManager }) => {
    // 1. Open the EventHub application URL.
    await page.goto(ENV.BASE_URL);
    await expect(page).toHaveTitle('EventHub — Discover & Book Events');
    await expect(poManager.homePage.heading).toBeVisible();
    await expect(poManager.homePage.authenticatedEmail).toBeVisible();
    await expect(poManager.homePage.logoutButton).toBeVisible();
    await expect(poManager.homePage.homeLink).toBeVisible();
    await expect(poManager.homePage.eventsLink).toBeVisible();
    await expect(poManager.homePage.bookingsLink).toBeVisible();
    await expect(poManager.homePage.apiDocsLink).toBeVisible();
    await expect(poManager.homePage.adminButton).toBeVisible();

    // 2. Activate the "Browse Events" link.
    await poManager.homePage.browseEventsLink.click();
    await expect(page).toHaveURL(/\/events$/);
    await expect(poManager.homePage.upcomingEventsHeading).toBeVisible();

    // 3. Navigate to Home, My Bookings, and Events using the header links.
    await poManager.homePage.homeLink.click();
    await expect(page).toHaveURL(/\/$/);
    await expect(poManager.homePage.heading).toBeVisible();

    await poManager.homePage.bookingsLink.click();
    await expect(page).toHaveURL(/\/bookings$/);
    await expect(poManager.homePage.bookingsHeading).toBeVisible();

    await poManager.homePage.eventsLink.click();
    await expect(page).toHaveURL(/\/events$/);
    await expect(poManager.homePage.upcomingEventsHeading).toBeVisible();
  });
});
