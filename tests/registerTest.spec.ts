import { ENV } from '../config/environment';
import { test, expect } from '../fixtures/fixtures';



test('User should be displayed with inline errors for empty fields',  async ({ registerPage }) => {
    await registerPage.fillRegistrationForm('', '');
    await registerPage.createAccountButton.click();
    await expect(registerPage.enterValidEmailError).toBeVisible();
    await expect(registerPage.pwdRequiredError).toBeVisible();
}); 

test('User should be able to register successfully',{tag:'@api'}, async ({ page,registerPage, apiMocks }) => {

    await apiMocks.mockRegisterApi(page, ENV.USER_NAME);
    await registerPage.fillRegistrationForm(ENV.USER_NAME, ENV.PASSWORD);
    await registerPage.createAccountButton.click();
    await expect(page).toHaveTitle('EventHub — Discover & Book Events');
}); 

test('Email already exists error',{tag:'@api'}, async ({ page,registerPage, apiMocks }) => {

    await apiMocks.mockRegisterEmailAlreadyExistsApi(page);
    await registerPage.fillRegistrationForm(ENV.USER_NAME, ENV.PASSWORD);
    await registerPage.createAccountButton.click();
    await expect(registerPage.emailAlreadyExistsError).toBeVisible();
}); 