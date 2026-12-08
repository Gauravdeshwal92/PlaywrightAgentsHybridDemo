import { test, expect } from '../fixtures/fixtures';
import { ENV } from '../config/environment';

test.use({ storageState: { cookies: [], origins: [] } });

test('User should able to login with invalid credentials', async ({ page,loginPage }) => {
    await page.goto(ENV.BASE_URL + '/login');
    await loginPage.fillLoginForm(ENV.USER_NAME, 'wrongpassword');
    await expect(loginPage.invalidEmailORPasswordError).toBeVisible();
});

test('User should able to login with valid credentials', async ({ page,loginPage }) => {
    await page.goto(ENV.BASE_URL + '/login');
    await loginPage.fillLoginForm(ENV.USER_NAME, ENV.PASSWORD);
    await expect(page).toHaveTitle('EventHub — Discover & Book Events');             
});
