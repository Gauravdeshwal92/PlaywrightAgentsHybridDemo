// spec: spec/test.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '../fixtures/fixtures';
import { ENV } from '../config/environment';

test.describe('Home and Navigation', () => {
  // No change required - no existing test covers the verified authenticated home page and primary navigation scenario.
  test('Verified authenticated home page and primary navigation', async ({ page, homePage }) => {
    // 1. Open the EventHub application URL.
    await page.goto(ENV.BASE_URL);
    await expect(page).toHaveTitle('EventHub — Discover & Book Events');
    await expect(homePage.heading).toBeVisible();
    await expect(homePage.authenticatedEmail).toBeVisible();
    await expect(homePage.logoutButton).toBeVisible();
    await expect(homePage.homeLink).toBeVisible();
    await expect(homePage.eventsLink).toBeVisible();
    await expect(homePage.bookingsLink).toBeVisible();
    await expect(homePage.apiDocsLink).toBeVisible();
    await expect(homePage.adminButton).toBeVisible();

    // 2. Activate the "Browse Events" link.
    await homePage.browseEventsLink.click();
    await expect(page).toHaveURL(/\/events$/);
    await expect(homePage.upcomingEventsHeading).toBeVisible();

    // 3. Navigate to Home, My Bookings, and Events using the header links.
    await homePage.homeLink.click();
    await expect(page).toHaveURL(/\/$/);
    await expect(homePage.heading).toBeVisible();

    await homePage.bookingsLink.click();
    await expect(page).toHaveURL(/\/bookings$/);
    await expect(homePage.bookingsHeading).toBeVisible();

    await homePage.eventsLink.click();
    await expect(page).toHaveURL(/\/events$/);
    await expect(homePage.upcomingEventsHeading).toBeVisible();
  });
});
