import { test, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';
import { DateTime } from 'luxon';

test.describe('end to end API validation', async () => {
    const BASE_URL = 'https://restful-booker.herokuapp.com';

    test('end to end api testing', {tag:'regression'},async ({ request }) => {
        // create the request
        const requestData = {
            "firstname": faker.person.firstName(),
            "lastname": faker.person.lastName(),
            "totalprice": faker.number.int({ min: 100, max: 9999 }),
            "depositpaid": faker.datatype.boolean(),
            "bookingdates": {
                "checkin": DateTime.now().toFormat('yyyy-MM-dd'),
                "checkout": DateTime.now().plus({ days: 5 }).toFormat("yyyy-MM-dd")
            },
            "additionalneeds": "Breakfast"
        }
        const response = await request.post(`${BASE_URL}/booking`, { data: requestData })
        expect(response.statusText()).toBe("OK");
        const responseBody = await response.json();
        console.log('First data is updated:', responseBody);
        const bookingId = responseBody.bookingid;
        console.log("BookingId is:", bookingId);

        //get the booking Id
        const getresponse = await request.get(`${BASE_URL}/booking/${bookingId}`);
        expect(getresponse.statusText()).toBe("OK");
        expect(getresponse.status()).toBe(200);
        const getjsonresponse = await getresponse.json();
        console.log("get response:", getjsonresponse);

        // create the auth token
        // const authFile = readFile("test-Data/auth.json");
        const tokenResponse = await request.post(`${BASE_URL}/auth`, {
            data: {
                "username": "admin",
                "password": "password123"
            }
        });
        const tokenResponseBody = await tokenResponse.json();

        expect(tokenResponse.status()).toBe(200);
        expect(tokenResponse.statusText()).toBe("OK");
        const token = tokenResponseBody.token;
        console.log(`Created token id : ${token}`);

        //update the booking using the patch request

        const patchresponse = await request.patch(`${BASE_URL}/booking/${bookingId}`, {
            headers: {
                "Accept": "application/json",
                "Cookie": `token=${token}`
            }, data: {
                "firstname": "James",
                "lastname": "Brown"
            }
        })
        expect(patchresponse.statusText()).toBe("OK");
        expect(patchresponse.status()).toBe(200);
        const patchjsonresponse = await patchresponse.json();
        console.log("Path response body:", patchjsonresponse);

        //update the booking using the put request 

        const putresponse = await request.put(`${BASE_URL}/booking/${bookingId}`, {
            headers: {
                "Accept": "application/json",
                "Cookie": `token=${token}`
            }, data: {
                "firstname": "James",
                "lastname": "Brown",
                "totalprice": 111,
                "depositpaid": true,
                "bookingdates": {
                    "checkin": "2018-01-01",
                    "checkout": "2019-01-01"
                },
                "additionalneeds": "Breakfast"
            }
        })
        expect(putresponse.statusText()).toBe("OK");
        expect(putresponse.status()).toBe(200);
        const putjsonresponse = await putresponse.json();
        console.log("Put response body:", putjsonresponse);

        //Delete the request 
        const deleteresponse = await request.delete(`${BASE_URL}/booking/${bookingId}`, {
            headers: {
                "Content-Type": "application/json",
                "Cookie": `token=${token}`
            }
        })
        expect(deleteresponse.status()).toBe(201);
        expect(deleteresponse.statusText()).toBe("Created");

    });
});
