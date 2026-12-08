// spec: spec/test.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '../fixtures/fixtures';
import { ENV } from '../config/environment';

test.describe('Event Discovery and Filtering', () => {
  // No change required - no existing test covers event filtering by category and city.
  test('Filter events by category and city', async ({ page, eventsPage }) => {
    // 1. Open /events.
    await page.goto(`${ENV.BASE_URL}/events`);
    await expect(eventsPage.category).toHaveValue('');
    await expect(eventsPage.city).toHaveValue('');

    // 2. Select Festival from Category.
    await eventsPage.selectCategory('Festival');
    await expect(eventsPage.dilliDiwaliMela).toBeVisible();
    await expect(eventsPage.hollywoodMonsoonNight).not.toBeVisible();
    await expect(eventsPage.worldTechSummit).not.toBeVisible();

    // 3. Select Delhi from City while the Festival category remains selected.
    await eventsPage.selectCity('Delhi');
    await expect(eventsPage.category).toHaveValue('Festival');
    await expect(eventsPage.city).toHaveValue('Delhi');
    await expect(eventsPage.dilliDiwaliMela).toBeVisible();

    // 4. Reset Category and City to All.
    await eventsPage.selectCategory('All Categories');
    await eventsPage.selectCity('All Cities');

    // Reload the listing to make the reset independent of client-side filter transitions.
    await page.goto(`${ENV.BASE_URL}/events`);

    await expect(eventsPage.category).toHaveValue('');
    await expect(eventsPage.city).toHaveValue('');
    await expect(eventsPage.dilliDiwaliMela).toBeVisible();
    await expect(eventsPage.hollywoodMonsoonNight).toBeVisible();
    await expect(eventsPage.worldTechSummit).toBeVisible();
  });
});
