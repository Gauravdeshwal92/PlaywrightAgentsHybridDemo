import { Locator, Page } from "@playwright/test";


export class HomePage {

    page: Page;
    bookNowButton: Locator;
    eventNameAvailable: Locator;
    heading: Locator;
    authenticatedEmail: Locator;
    logoutButton: Locator;
    homeLink: Locator;
    eventsLink: Locator;
    bookingsLink: Locator;
    apiDocsLink: Locator;
    adminButton: Locator;
    browseEventsLink: Locator;
    upcomingEventsHeading: Locator;
    bookingsHeading: Locator;
    footer: Locator;
    footerBrowseEvents: Locator;
    footerBookings: Locator;
    footerManageEvents: Locator;
    footerApiDocs: Locator;
    footerAcademyLink: Locator;
    footerTechSmartHireLinks: Locator;

    constructor(page: Page) {
        this.page = page;
        this.eventNameAvailable = page.getByTestId('event-card');
        this.bookNowButton = page.getByRole('link', { name: 'Book Now' });
        this.heading = page.getByRole('heading', { name: 'Discover & Book Amazing Events' });
        this.authenticatedEmail = page.getByText(/@/);
        this.logoutButton = page.getByTestId('logout-btn');
        this.homeLink = page.getByRole('link', { name: 'Home', exact: true });
        this.eventsLink = page.getByRole('link', { name: 'Events', exact: true });
        this.bookingsLink = page.getByTestId('nav-bookings');
        this.apiDocsLink = page.getByRole('link', { name: 'API Docs', exact: true });
        this.adminButton = page.getByRole('button', { name: 'Admin', exact: true });
        this.browseEventsLink = page.getByRole('link', { name: 'Browse Events →' });
        this.upcomingEventsHeading = page.getByRole('heading', { name: 'Upcoming Events' });
        this.bookingsHeading = page.getByRole('heading', { name: 'My Bookings' });
        this.footer = page.getByRole('contentinfo');
        this.footerBrowseEvents = this.footer.getByRole('link', { name: 'Browse Events', exact: true });
        this.footerBookings = this.footer.getByRole('link', { name: 'My Bookings', exact: true });
        this.footerManageEvents = this.footer.getByRole('link', { name: 'Manage Events', exact: true });
        this.footerApiDocs = this.footer.getByRole('link', { name: 'API Documentation', exact: true });
        this.footerAcademyLink = this.footer.getByRole('link', { name: /rahulshettyacademy\.com/ });
        this.footerTechSmartHireLinks = this.footer.getByRole('link', { name: /techsmarthire\.com/ });
    }

    async clickBookNowButtonForEvent(eventName: string) {
        await this.eventNameAvailable
        .filter({ has: this.page.getByRole('heading', { name: eventName }) })
        .getByTestId('book-now-btn')
        .click();
    }
}