import { test, expect } from '@playwright/test';

test.describe('Create Booking API Tests', () => {
    const BASE_URL = 'https://restful-booker.herokuapp.com';

    test('Create booking Api', { tag: '@sanity' }, async ({ request }) => {
        const requestData = {
            "firstname": "Jim",
            "lastname": "Brown",
            "totalprice": 111,
            "depositpaid": true,
            "bookingdates": {
                "checkin": "2018-01-01",
                "checkout": "2019-01-01"
            },
            "additionalneeds": "Breakfast"
        }
        console.log("Request is sent");

        const response = await request.post(`${BASE_URL}/booking`, { data: requestData });
         console.log("Request is completely");
        expect(response.status()).toBe(200);
        expect(response.statusText()).toBe("OK");
        const responseBody = await response.json();
        console.log(responseBody);
        console.log(responseBody);
        expect(responseBody).toHaveProperty('bookingid');
        expect(responseBody).toHaveProperty('booking');
        expect(requestData.firstname).toBe(responseBody.booking.firstname);
        console.log("Booking ID is:", responseBody.bookingid);
         console.log("Booking ID is:",responseBody.bookingid);


    })
})
