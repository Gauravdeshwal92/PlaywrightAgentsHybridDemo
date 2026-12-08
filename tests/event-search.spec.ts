// spec: spec/test.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '../fixtures/fixtures';
import { ENV } from '../config/environment';

test.describe('Event Discovery and Filtering', () => {
  // No change required - no existing test covers event search by title or venue.
  test('Search events by title or venue', async ({ page, eventsPage }) => {
    // 1. Open /events.
    await page.goto(`${ENV.BASE_URL}/events`);
    await expect(eventsPage.search).toBeVisible();
    await expect(eventsPage.articles.first()).toBeVisible();

    // 2. Enter the title "Dilli Diwali Mela" in search.
    await eventsPage.searchEvents('Dilli Diwali Mela');
    await expect(eventsPage.dilliDiwaliMela).toBeVisible();
    await expect(eventsPage.hollywoodMonsoonNight).not.toBeVisible();
    await expect(eventsPage.worldTechSummit).not.toBeVisible();

    // 3. Clear search and enter a venue fragment such as "Pragati Maidan".
    await eventsPage.searchEvents('');
    await eventsPage.searchEvents('Pragati Maidan');
    await expect(eventsPage.dilliDiwaliMela).toBeVisible();

    // 4. Enter text that matches no event.
    await eventsPage.searchEvents('NoSuchEventName');
    await expect(eventsPage.articles).toHaveCount(0);
    await expect(eventsPage.dilliDiwaliMela).not.toBeVisible();
  });
});
