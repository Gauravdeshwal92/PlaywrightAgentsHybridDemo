import { test, expect } from '../fixtures/fixtures';
import { ENV } from '../config/environment';    



test('Book an event successfully', async ({ page, poManager }) => {
    await page.goto(ENV.BASE_URL);
    await poManager.homePage.clickBookNowButtonForEvent(ENV.EVENT_NAME);
    await poManager.confirmPage.fillBookingForm(ENV.FULL_NAME, ENV.EMAIL, ENV.PHONE);
    await poManager.confirmPage.confirmBookingButton.click();
    await expect(poManager.confirmPage.bookingSuccessMessage).toBeVisible();

})