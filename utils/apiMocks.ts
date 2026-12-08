import { Page } from '@playwright/test';
import { REGISTER_SUCCESS_RESPONSE } from '../testData/authMockData';

export class ApiMocks {

    page: Page;

    constructor(page: Page) {
        this.page = page;
    }



     async mockRegisterApi(page: Page, email: string) {
        await page.route('https://api.eventhub.rahulshettyacademy.com/api/auth/register', async (route) => {
            await route.fulfill({
                status: 201,
                contentType: 'application/json',
                body: JSON.stringify({
                    ...REGISTER_SUCCESS_RESPONSE,
                    user: {
                        ...REGISTER_SUCCESS_RESPONSE.user,
                        email: email
                    }
                })
            });
        }   );
    }



     async mockRegisterEmailAlreadyExistsApi(page: Page) {
        await page.route('https://api.eventhub.rahulshettyacademy.com/api/auth/register', async (route) => {
            await route.fulfill({
                status: 400,
                contentType: 'application/json',
                body: JSON.stringify({
                    success: false,
                    error: 'Email already exists',
                    details: []
                })
            });
        }   );
    }
}   


