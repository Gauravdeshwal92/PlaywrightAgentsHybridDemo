// spec: spec/test.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';
import { ENV } from '../config/environment';

test.describe('Home and Navigation', () => {
  // No change required - no existing test covers the footer and external destination links scenario.
  test('Footer and external destination links', async ({ page }) => {
    // 1. Scroll to the footer and inspect the application and external links.
    await page.goto(ENV.BASE_URL);

    const footer = page.getByRole('contentinfo');
    await footer.scrollIntoViewIfNeeded();
    await expect(footer.getByRole('link', { name: 'Browse Events', exact: true })).toBeVisible();
    await expect(footer.getByRole('link', { name: 'My Bookings', exact: true })).toBeVisible();
    await expect(footer.getByRole('link', { name: 'Manage Events', exact: true })).toBeVisible();
    await expect(footer.getByRole('link', { name: 'API Documentation', exact: true })).toBeVisible();

    await expect(footer.getByRole('link', { name: 'Browse Events', exact: true })).toHaveAttribute('href', '/events');
    await expect(footer.getByRole('link', { name: 'My Bookings', exact: true })).toHaveAttribute('href', '/bookings');
    await expect(footer.getByRole('link', { name: 'Manage Events', exact: true })).toHaveAttribute('href', '/admin/events');
    await expect(footer.getByRole('link', { name: 'API Documentation', exact: true })).toHaveAttribute('href', 'https://api.eventhub.rahulshettyacademy.com/api/docs');

    await expect(footer.getByRole('link', { name: /rahulshettyacademy\.com/ })).toHaveAttribute('href', 'https://rahulshettyacademy.com');
    const techSmartHireLinks = footer.getByRole('link', { name: /techsmarthire\.com/ });
    await expect(techSmartHireLinks).toHaveCount(2);
    for (let index = 0; index < 2; index++) {
      await expect(techSmartHireLinks.nth(index)).toHaveAttribute('href', 'https://techsmarthire.com');
    }
  });
});
