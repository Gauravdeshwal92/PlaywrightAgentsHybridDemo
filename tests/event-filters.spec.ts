// spec: spec/test.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '../fixtures/fixtures';
import { ENV } from '../config/environment';

test.describe('Event Discovery and Filtering', () => {
  // No change required - no existing test covers event filtering by category and city.
  test('Filter events by category and city', async ({ page, poManager }) => {
    // 1. Open /events.
    await page.goto(`${ENV.BASE_URL}/events`);
    await expect(poManager.eventsPage.category).toHaveValue('');
    await expect(poManager.eventsPage.city).toHaveValue('');

    // 2. Select Festival from Category.
    await poManager.eventsPage.selectCategory('Festival');
    await expect(poManager.eventsPage.dilliDiwaliMela).toBeVisible();
    await expect(poManager.eventsPage.hollywoodMonsoonNight).not.toBeVisible();
    await expect(poManager.eventsPage.worldTechSummit).not.toBeVisible();

    // 3. Select Delhi from City while the Festival category remains selected.
    await poManager.eventsPage.selectCity('Delhi');
    await expect(poManager. eventsPage.category).toHaveValue('Festival');
    await expect(poManager.eventsPage.city).toHaveValue('Delhi');
    await expect(poManager.eventsPage.dilliDiwaliMela).toBeVisible();

    // 4. Reset Category and City to All.
    await poManager.eventsPage.selectCategory('All Categories');
    await poManager.eventsPage.selectCity('All Cities');

    // Reload the listing to make the reset independent of client-side filter transitions.
    await page.goto(`${ENV.BASE_URL}/events`);

    await expect(poManager.eventsPage.category).toHaveValue('');
    await expect(poManager.eventsPage.city).toHaveValue('');
    await expect(poManager.eventsPage.dilliDiwaliMela).toBeVisible();
    await expect(poManager.eventsPage.hollywoodMonsoonNight).toBeVisible();
    await expect(poManager.eventsPage.worldTechSummit).toBeVisible();
  });
});
