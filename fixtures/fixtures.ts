import { test as base } from '@playwright/test';
import { RegisterPage } from '../pages/registerPage';
import { ApiMocks } from '../utils/apiMocks';
import { ENV, Credentials } from '../config/environment';
import {PoManager} from '../pages/POManager';


type MyFixtures = {
 apiMocks: ApiMocks;
  poManager: PoManager;
  testUser: Credentials;
};

export const test = base.extend<MyFixtures>({
  poManager: async ({ page }, use) => {
    const poManager = new PoManager(page);
    await use(poManager);
  },

  apiMocks: async ({ page }, use) => {
    const apiMocks = new ApiMocks(page);
    await use(apiMocks);
  },

  testUser: async ({}, use, testInfo) => {
    await use(ENV.getUserForWorker(testInfo.parallelIndex));
  },
});

export { expect } from '@playwright/test';