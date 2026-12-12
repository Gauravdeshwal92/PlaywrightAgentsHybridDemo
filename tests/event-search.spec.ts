// spec: spec/test.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '../fixtures/fixtures';
import { ENV } from '../config/environment';

test.describe('Event Discovery and Filtering', () => {
  // No change required - no existing test covers event search by title or venue.
  test('Search events by title or venue', async ({ page, poManager }) => {
    // 1. Open /events.
    await page.goto(`${ENV.BASE_URL}/events`);
    await expect(poManager.eventsPage.search).toBeVisible();
    await expect(poManager.eventsPage.articles.first()).toBeVisible();

    // 2. Enter the title "Dilli Diwali Mela" in search.
    await poManager.eventsPage.searchEvents('Dilli Diwali Mela');
    await expect(poManager.eventsPage.dilliDiwaliMela).toBeVisible();
    await expect(poManager.eventsPage.hollywoodMonsoonNight).not.toBeVisible();
    await expect(poManager.eventsPage.worldTechSummit).not.toBeVisible();

    // 3. Clear search and enter a venue fragment such as "Pragati Maidan".
    await poManager.eventsPage.searchEvents('');
    await poManager.eventsPage.searchEvents('Pragati Maidan');
    await expect(poManager.eventsPage.dilliDiwaliMela).toBeVisible();

    // 4. Enter text that matches no event.
    await poManager.eventsPage.searchEvents('NoSuchEventName');
    await expect(poManager.eventsPage.articles).toHaveCount(0);
    await expect(poManager.eventsPage.dilliDiwaliMela).not.toBeVisible();
  });
});
