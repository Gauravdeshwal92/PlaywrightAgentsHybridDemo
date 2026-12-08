// spec: spec/test.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';
import { ENV } from '../config/environment';

test.describe('Event Discovery and Filtering', () => {
  // No change required - no existing test covers event search by title or venue.
  test('Search events by title or venue', async ({ page }) => {
    // 1. Open /events.
    await page.goto(`${ENV.BASE_URL}/events`);
    const search = page.getByPlaceholder('Search events, venues…');
    await expect(search).toBeVisible();
    await expect(page.getByRole('article').first()).toBeVisible();

    // 2. Enter the title "Dilli Diwali Mela" in search.
    await search.fill('Dilli Diwali Mela');
    await expect(page.getByRole('link', { name: 'Dilli Diwali Mela' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Hollywood Monsoon Night — Los Angeles' })).not.toBeVisible();
    await expect(page.getByRole('link', { name: 'World Tech Summit' })).not.toBeVisible();

    // 3. Clear search and enter a venue fragment such as "Pragati Maidan".
    await search.fill('');
    await search.fill('Pragati Maidan');
    await expect(page.getByRole('link', { name: 'Dilli Diwali Mela' })).toBeVisible();

    // 4. Enter text that matches no event.
    await search.fill('NoSuchEventName');
    await expect(page.getByRole('article')).toHaveCount(0);
    await expect(page.getByRole('heading', { name: 'Dilli Diwali Mela' })).not.toBeVisible();
  });
});
