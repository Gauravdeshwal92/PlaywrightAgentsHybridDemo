import { Locator, Page } from "@playwright/test";


export class ConfirmPage {


    page: Page;
    featuredEventMessafe: Locator;
    fullNameInput: Locator;
    emailInput: Locator;
    phoneInput: Locator;
    confirmBookingButton: Locator;
    bookingSuccessMessage: Locator;

    constructor(page: Page) {
        this.page = page;
        this.featuredEventMessafe = page.getByText('This is a featured event — always available for practice');
        this.fullNameInput = page.getByLabel('Full Name');
        this.emailInput = page.getByLabel('Email');
        this.phoneInput = page.getByLabel('Phone Number');
        this.confirmBookingButton = page.getByRole('button', { name: 'Confirm Booking' });
        this.bookingSuccessMessage = page.getByRole('heading', { name: 'Booking Confirmed'});

    }


    async fillBookingForm(fullName: string, email: string, phone: string) {
        await this.fullNameInput.fill(fullName);
        await this.emailInput.fill(email);
        await this.phoneInput.fill(phone);
    }

}
  