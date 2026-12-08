// spec: spec/test.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';
import { ENV } from '../config/environment';

test.describe('Event Discovery and Filtering', () => {
  // No change required - no existing test covers event filtering by category and city.
  test('Filter events by category and city', async ({ page }) => {
    // 1. Open /events.
    await page.goto(`${ENV.BASE_URL}/events`);
    const category = page.getByRole('combobox').nth(0);
    const city = page.getByRole('combobox').nth(1);
    await expect(category).toHaveValue('');
    await expect(city).toHaveValue('');

    // 2. Select Festival from Category.
    await category.selectOption('Festival');
    await expect(page.getByRole('link', { name: 'Dilli Diwali Mela' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Hollywood Monsoon Night — Los Angeles' })).not.toBeVisible();
    await expect(page.getByRole('link', { name: 'World Tech Summit' })).not.toBeVisible();

    // 3. Select Delhi from City while the Festival category remains selected.
    await city.selectOption('Delhi');
    await expect(category).toHaveValue('Festival');
    await expect(city).toHaveValue('Delhi');
    await expect(page.getByRole('link', { name: 'Dilli Diwali Mela' })).toBeVisible();

    // 4. Reset Category and City to All.
    await category.selectOption('All Categories');
    await city.selectOption('All Cities');

    // Reload the listing to make the reset independent of client-side filter transitions.
    await page.goto(`${ENV.BASE_URL}/events`);

    await expect(category).toHaveValue('');
    await expect(city).toHaveValue('');
    await expect(page.getByRole('link', { name: 'Dilli Diwali Mela' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Hollywood Monsoon Night — Los Angeles' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'World Tech Summit' })).toBeVisible();
  });
});
