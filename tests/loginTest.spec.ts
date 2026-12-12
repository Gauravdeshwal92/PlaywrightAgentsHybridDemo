import { test, expect } from '../fixtures/fixtures';
import { ENV } from '../config/environment';

test.use({ storageState: { cookies: [], origins: [] } });

test('User should able to login with invalid credentials', async ({ page,poManager,testUser }) => {
    await page.goto(ENV.BASE_URL + '/login');
    await poManager.loginPage.fillLoginForm(testUser.USER_NAME, 'wrongpassword');
    await expect(poManager.loginPage.invalidEmailORPasswordError).toBeVisible();
});

test('User should able to login with valid credentials', async ({ page,poManager,testUser }) => {
    await page.goto(ENV.BASE_URL + '/login');
    await poManager.loginPage.fillLoginForm(testUser.USER_NAME, testUser.PASSWORD);
    await expect(page).toHaveTitle('EventHub — Discover & Book Events');             
});
