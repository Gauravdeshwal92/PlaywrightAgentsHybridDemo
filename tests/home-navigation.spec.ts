// spec: spec/test.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';
import { ENV } from '../config/environment';

test.describe('Home and Navigation', () => {
  // No change required - no existing test covers the verified authenticated home page and primary navigation scenario.
  test('Verified authenticated home page and primary navigation', async ({ page }) => {
    // 1. Open the EventHub application URL.
    await page.goto(ENV.BASE_URL);
    await expect(page).toHaveTitle('EventHub — Discover & Book Events');
    await expect(page.getByRole('heading', { name: 'Discover & Book Amazing Events' })).toBeVisible();
    await expect(page.getByText(/@/)).toBeVisible();
    await expect(page.getByTestId('logout-btn')).toBeVisible();
    await expect(page.getByRole('link', { name: 'Home', exact: true })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Events', exact: true })).toBeVisible();
    await expect(page.getByTestId('nav-bookings')).toBeVisible();
    await expect(page.getByRole('link', { name: 'API Docs', exact: true })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Admin', exact: true })).toBeVisible();

    // 2. Activate the "Browse Events" link.
    await page.getByRole('link', { name: 'Browse Events →' }).click();
    await expect(page).toHaveURL(/\/events$/);
    await expect(page.getByRole('heading', { name: 'Upcoming Events' })).toBeVisible();

    // 3. Navigate to Home, My Bookings, and Events using the header links.
    await page.getByRole('link', { name: 'Home', exact: true }).click();
    await expect(page).toHaveURL(/\/$/);
    await expect(page.getByRole('heading', { name: 'Discover & Book Amazing Events' })).toBeVisible();

    await page.getByTestId('nav-bookings').click();
    await expect(page).toHaveURL(/\/bookings$/);
    await expect(page.getByRole('heading', { name: 'My Bookings' })).toBeVisible();

    await page.getByRole('link', { name: 'Events', exact: true }).click();
    await expect(page).toHaveURL(/\/events$/);
    await expect(page.getByRole('heading', { name: 'Upcoming Events' })).toBeVisible();
  });
});
