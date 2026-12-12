import { ENV } from '../config/environment';
import { test, expect } from '../fixtures/fixtures';


test.beforeEach(async ({ poManager }) => {
    await poManager.registerPage.navigateToRegisterPage(ENV.BASE_URL + '/register');
})

test('User should be displayed with inline errors for empty fields',  async ({ poManager }) => {
    await poManager.registerPage.fillRegistrationForm('', '');
    await poManager.registerPage.createAccountButton.click();
    await expect(poManager.registerPage.enterValidEmailError).toBeVisible();
    await expect(poManager.registerPage.pwdRequiredError).toBeVisible();
}); 

test('User should be able to register successfully',{tag:'@api'}, async ({ page,poManager, apiMocks }) => {

    await apiMocks.mockRegisterApi(page, ENV.USER_NAME);
    await poManager.registerPage.fillRegistrationForm(ENV.USER_NAME, ENV.PASSWORD);
    await poManager.registerPage.createAccountButton.click();
    await expect(page).toHaveTitle('EventHub — Discover & Book Events');
}); 

test('Email already exists error',{tag:'@api'}, async ({ page,poManager, apiMocks }) => {

    await apiMocks.mockRegisterEmailAlreadyExistsApi(page);
    await poManager.registerPage.fillRegistrationForm(ENV.USER_NAME, ENV.PASSWORD);
    await poManager.registerPage.createAccountButton.click();
    await expect(poManager.registerPage.emailAlreadyExistsError).toBeVisible();
}); 