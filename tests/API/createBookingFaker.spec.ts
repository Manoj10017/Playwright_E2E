import { test, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';
import { DateTime } from 'luxon';

test.describe('faker library', async () => {

    const BASE_URL = 'https://restful-booker.herokuapp.com';

    test('create booking using the faker library',{tag:'@smoke'}, async ({ request }) => {
        const requestData = {
            "firstname": faker.person.firstName(),
            "lastname": faker.person.lastName(),
            "totalprice": faker.number.int({ min: 100, max: 9999 }),
            "depositpaid": faker.datatype.boolean(),
            "bookingdates": {
                "checkin": DateTime.now().toFormat('yyyy-MM-dd'),
                "checkout": DateTime.now().plus({ day: 5 }).toFormat("yyyy-mm-dd")
            },
            "additionalneeds": "Breakfast"
        }
        const response = await request.post(`${BASE_URL}/booking`, { data:requestData})
        expect(response.statusText()).toBe("OK");
        const responseBody = await response.json();
        console.log(responseBody);
        expect(responseBody).toHaveProperty('bookingid');
        expect(responseBody).toHaveProperty('booking');
        expect(requestData.firstname).toBe(responseBody.booking.firstname);
        console.log("Booking ID:", responseBody.bookingid);
        console.log("faker data:",requestData)


    })


})