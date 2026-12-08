import { test, expect } from '../fixtures/fixtures';
import { ENV } from '../config/environment';    



test('Book an event successfully', async ({ page, homePage, confirmPage }) => {
    await page.goto(ENV.BASE_URL);
    await homePage.clickBookNowButtonForEvent(ENV.EVENT_NAME);
    await confirmPage.fillBookingForm(ENV.FULL_NAME, ENV.EMAIL, ENV.PHONE);
    await confirmPage.confirmBookingButton.click();
    await expect(confirmPage.bookingSuccessMessage).toBeVisible();

})