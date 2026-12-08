import { Locator, Page } from "@playwright/test";


export class LoginPage {


    page: Page;
    usernameInput: Locator;
    passwordInput: Locator;
    signInButton: Locator;
    invalidEmailORPasswordError: Locator;

    constructor(page: Page) {
        this.page = page;
        this.usernameInput = page.getByPlaceholder('you@email.com');
        this.passwordInput = page.getByLabel('Password');
        this.signInButton = page.getByRole('button',{name :'Sign In'});
        this.invalidEmailORPasswordError = page.getByText('Invalid email or password')
    }

    async fillLoginForm(email: string, password: string) {
        await this.usernameInput.fill(email);
        await this.passwordInput.fill(password);
        await this.signInButton.click();
    }

}