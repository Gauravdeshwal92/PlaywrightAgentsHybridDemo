import {Page, expect, Locator} from '@playwright/test';

export class RegisterPage {

    page: Page;
    usernameInput: Locator;
    passwordInput: Locator;
    repeatPasswordInput: Locator;
    createAccountButton: Locator;
    enterValidEmailError: Locator;
    pwdRequiredError: Locator;
    emailAlreadyExistsError: Locator;


    constructor(page: Page) {
        this.page = page;
        this.usernameInput = page.getByPlaceholder('you@email.com');
        this.passwordInput = page.getByTestId('register-password');
        this.createAccountButton = page.getByRole('button', { name: 'Create Account' }) ;
        this.repeatPasswordInput = page.getByPlaceholder('Repeat your password');
        this.enterValidEmailError = page.getByText('Enter a valid email');  
        this.pwdRequiredError = page.getByText('Password does not meet the requirements below'); 
        this.emailAlreadyExistsError = page.getByText('Email already exists');

    }


    async navigateToRegisterPage(url: string) {
        await this.page.goto(url);
    }

    async fillRegistrationForm(email: string, password: string) {
        await this.usernameInput.fill(email);
        await this.passwordInput.fill(password);
        await this.repeatPasswordInput.fill(password);
    }


}