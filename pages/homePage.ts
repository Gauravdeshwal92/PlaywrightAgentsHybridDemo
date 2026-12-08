import { Locator, Page } from "@playwright/test";


export class HomePage {

    page: Page;
    bookNowButton: Locator;
    eventNameAvailable: Locator;

    constructor(page: Page) {
        this.page = page;
        this.eventNameAvailable = page.getByTestId('event-card');
        this.bookNowButton = page.getByRole('link', { name: 'Book Now' });
        
    }

    async clickBookNowButtonForEvent(eventName: string) {
        await this.eventNameAvailable
        .filter({ has: this.page.getByRole('heading', { name: eventName }) })
        .getByTestId('book-now-btn')
        .click();
    }
}