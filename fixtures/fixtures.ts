import { test as base } from '@playwright/test';
import { RegisterPage } from '../pages/registerPage';
import { ApiMocks } from '../utils/apiMocks';
import { ENV } from '../config/environment';
import { LoginPage } from '../pages/loginPage';
import { HomePage } from '../pages/homePage';
import { ConfirmPage } from '../pages/confirmPage';
import { EventsPage } from '../pages/eventsPage';


type MyFixtures = {
  registerPage: RegisterPage;
  apiMocks: ApiMocks;
  loginPage: LoginPage;
  homePage: HomePage;
  confirmPage: ConfirmPage;
  eventsPage: EventsPage;
};

export const test = base.extend<MyFixtures>({
  registerPage: async ({ page }, use) => {
    const registerPage = new RegisterPage(page);
    await registerPage.navigateToRegisterPage(ENV.BASE_URL + '/register');
    await use(registerPage);
  },

  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await use(loginPage);
  },
    homePage: async ({ page }, use) => {
    const homePage = new HomePage(page);
    await use(homePage);
  },
    confirmPage: async ({ page }, use) => {
    const confirmPage = new ConfirmPage(page);
    await use(confirmPage);
  },
    eventsPage: async ({ page }, use) => {
    const eventsPage = new EventsPage(page);
    await use(eventsPage);
  },

  apiMocks: async ({ page }, use) => {
    const apiMocks = new ApiMocks(page);
    await use(apiMocks);
  },
});

export { expect } from '@playwright/test';