import {test,expect} from '@playwright/test';

test('login to the app',async ({page})=>{

    page.goto("https://demowebshop.tricentis.com/login")

    const [response]=await Promise.all([
page.waitForResponse(response =>
            response.url().includes('/login') &&
            response.status() === 200
    ),
        await page.locator("//a[text()='Log in']").click()
    ])
//


});
