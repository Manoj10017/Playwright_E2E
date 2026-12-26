import { test, expect } from '@playwright/test';

test('select the lowest price', async ({ page }) => {
    await page.goto('https://blazedemo.com/');
    await page.locator('select[name="fromPort"]').selectOption({ value: 'Paris' });
    await page.locator('select[name="toPort"]').selectOption({ value: 'Rome' });
    await page.locator('input[value="Find Flights"]').click();


    let rows = page.locator('.table tbody tr');
    let lowestPrice = Infinity;
    let lowestIndex = -1;

    for (let i = 0; i < await rows.count(); i++) {
        let rawPrice = await rows.nth(i).locator('td').nth(5).innerText();
        let price = Number(rawPrice.replace(/[^0-9.]/g, ''));

        if (price < lowestPrice) {
            lowestPrice = price;
            lowestIndex = i;
        }
    }
    console.log('Lowest price', lowestPrice);
    console.log('Lowest index', lowestIndex);
    await rows.nth(lowestIndex).getByRole('button',{name:'Choose This Flight'}).click();

})