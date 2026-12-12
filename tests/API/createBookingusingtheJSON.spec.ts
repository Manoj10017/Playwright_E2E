import { test, expect } from '@playwright/test';
import fs from 'fs';

test.describe('reading the data from the json file', () => {
    const BASE_URL = 'https://restful-booker.herokuapp.com';
    const filepath = './test-data/PostcreateBooking.json';
    const inputdata = JSON.parse(fs.readFileSync(filepath, 'utf-8'));

    test('reading the data from external json',{tag:'@regression'}, async ({ request }) => {

        const response = await request.post(`${BASE_URL}/booking`, { data: inputdata });
        expect(response.status()).toBe(200);
        expect(response.statusText()).toBe("OK");
        const responseBody = await response.json();
        console.log(responseBody);
        expect(responseBody).toHaveProperty('bookingid');
        expect(responseBody).toHaveProperty('booking');
        expect(inputdata.firstname).toBe(responseBody.booking.firstname);
        console.log("Booking ID:", responseBody.bookingid);


    })




})