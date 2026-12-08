import {test as setup, expect} from '@playwright/test';
import { ENV } from '../config/environment';
import { LoginPage } from '../pages/loginPage';


const authFile = 'auth/auth.setup.json';

setup('extract token to insert into login calls', async ({ page,request }) => {

   const response = await request.post(ENV.LOGIN_API_URL, {

    data: {
      email: ENV.USER_NAME,
      password: ENV.PASSWORD
    }
  });

  expect(response.ok()).toBeTruthy();
  const responseBody = await response.json();
  const token = responseBody.token;
  await page.goto(ENV.BASE_URL);
  await page.evaluate((authToken) => {
    window.localStorage.setItem('eventhub_token', authToken);
  }, token); 

  await page.context().storageState({ path: authFile });



  /*setup('authenticate user', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await page.goto(ENV.BASE_URL);
  await loginPage.fillLoginForm(ENV.USER_NAME, ENV.PASSWORD);

  // Wait until the home page finishes loading after login
  await expect(page.getByRole('heading', { name: 'Discover & Book Amazing Events' })).toBeVisible();

  // Captures ALL localStorage keys (token, user, etc.) and ALL cookies
  await page.context().storageState({ path: authFile });
  */
});


