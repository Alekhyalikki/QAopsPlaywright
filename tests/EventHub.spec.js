import {test,expect} from '@playwright/test'
function futureDateValue() {
    const date = new Date();
    date.setDate(date.getDate() + 7);

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}T18:30`;
}

test('@Web Event Hub entire flow', async({page})=>
{
    await page.goto(" https://eventhub.rahulshettyacademy.com");

    /*await page.getByText("Register").click();
    const email= await page.locator("#register-email").fill("jalekhya04@gmail.com");
    const password= await page.locator("#register-password").fill("Alekhya@12345");
    await page.getByPlaceholder("Repeat your password").fill("Alekhya@12345");
    await page.locator("#register-btn").click();*/
    
    const email="jalekhya04@gmail.com";
    const pswd="Alekhya@12345";
    const name="Alekhya";
    const phno="6281686484";
    const eventTitle="Newly created event";
    await page.locator("#email").fill(email);
    await page.locator("#password").fill(pswd);
    await page.locator("#login-btn").click();
    await page.locator("#event-card").first().waitFor();
    await page.getByRole('button',{name:'Admin'}).click();
    await page.locator("a[href='/admin/events']").first().click();
    await page.locator("#event-title-input").fill(eventTitle);
    await page.getByPlaceholder("Describe the event…").fill("Newly created event today");
    await page.locator("#category").selectOption("Concert");
    await page.locator("#city").fill("Hyderabad");
    await page.getByLabel("Venue").fill("Hitech city, Hyd, 500040");
    const futureDate = futureDateValue();
    await page.getByLabel("Event Date & Time").fill(futureDate);
    await page.getByLabel("Price ($)").fill("100");
    await page.getByLabel("Total Seats").fill("50");
    await page.getByLabel("Image URL (optional)").fill("www.test.com");
    await page.locator("button[type='submit']").click();

    await page.locator("#nav-events").click();
    await page.waitForLoadState("networkidle");
    await page.getByTestId("event-card").first().waitFor();
    const eventCard=await page.getByTestId("event-card").filter({hasText:'Newly created event'});
    await expect(eventCard).toBeVisible({timeout:5000});
    console.log("Event card found:", await eventCard.count());
    console.log("Card text:", await eventCard.innerText());
    const seatText = await eventCard.locator("span").filter({ hasText: /seats available/i }).innerText();
    console.log("Seat text:", seatText);
    const seatsBeforeBooking = parseInt(seatText.match(/\d+/)[0], 10);
    console.log("Seats before booking:", seatsBeforeBooking);
    await eventCard.getByTestId("book-now-btn").click();

    await page.waitForLoadState('networkidle');
    await page.locator(".shadow-lg").waitFor();
    await expect(page.locator("#ticket-count")).toHaveText("1");
    await page.getByLabel("Full Name").fill(name);
    await page.getByLabel("Email").fill(email);
    await page.getByLabel("Phone Number").fill(phno);
    await page.locator("#confirm-booking").click();
    await expect(page.getByText("Your tickets are reserved.")).toBeVisible();
    const bookingRefLabel = page.getByText("Booking Ref", { exact: true }).locator("..");
    const bookingRef = await bookingRefLabel.locator("span").nth(1).innerText();
    console.log("Booking Reference:", await bookingRefLabel.innerText());

    await page.getByRole('button',{name:'View My Bookings'}).click();
    await page.waitForLoadState('networkidle');
    await page.getByTestId("booking-card").first().isVisible();
    const bookingCard = page.getByTestId("booking-card").filter({
        has: page.locator(".booking-ref", { hasText: bookingRef })
    });
    await expect(bookingCard).toBeVisible();
    await expect(bookingCard).toContainText(eventTitle);

    await page.locator("#nav-events").click();
    await page.waitForLoadState("networkidle");
    await page.getByTestId("event-card").first().waitFor();
    //const eventCard=await page.getByTestId("event-card").filter({hasText:'Newly created event'});
    await expect(eventCard).toBeVisible({timeout:5000});
    const seatsAfterBooking = seatsBeforeBooking - 1;
    const availableSeats = eventCard.locator("span").filter({ hasText: /seats available/i });    
    //const seatsAfterBooking = parseInt(seatText1.match(/\d+/)[0], 10);
    await expect(availableSeats).toHaveText(`${seatsAfterBooking} seats available`,{ timeout: 10000 });
    console.log("Seats before booking:", seatsBeforeBooking);
    console.log("Seats after booking:", seatsAfterBooking);
});

    test('Refund eligibility check', async({page})=>      
    {
    await page.goto(" https://eventhub.rahulshettyacademy.com");
    const email="jalekhya05@gmail.com";
    const pswd="Alekhya@12345";
    const name="Alekhya";
    const phno="6281686484";
    const eventTitle="Newly created event";
    await page.locator("#email").fill(email);
    await page.locator("#password").fill(pswd);
    await page.locator("#login-btn").click();
    await page.locator("#event-card").first().waitFor();
    await page.getByTestId("event-card").first().getByTestId("book-now-btn").click();
    await page.waitForLoadState('networkidle');
    await page.locator(".shadow-lg").waitFor();
    await expect(page.locator("#ticket-count")).toHaveText("1");
    await page.getByLabel("Full Name").fill(name);
    await page.getByLabel("Email").fill(email);
    await page.getByLabel("Phone Number").fill(phno);
    await page.locator("#confirm-booking").click();
    await page.locator("a[href='/bookings']").nth(1).click();
    await page.waitForLoadState('networkidle');
    await page.locator("#booking-card").first().waitFor();
    await expect(page.getByText('My Bookings').nth(1)).toBeVisible();
    console.log(await page.getByText('My Bookings').nth(1).textContent());
    await page.getByText("View Details").first().click();
    await expect(page.getByText('Event Details')).toBeVisible();
    console.log(await page.getByText('Event Details').textContent());
    const bookingReference = await page.locator('span.font-mono').nth(1).innerText();
    console.log('booking reference no: ',bookingReference);
    const eventName= await page.locator("h1.text-2xl").innerText();
    console.log('Event name: ',eventName);
    if(bookingReference[0]===eventName[0])
    {
        console.log("First characters are same");
    }
    else{
        console.log("First charaters are not same");
    }
    await page.getByTestId("check-refund-btn").click();
    await expect(page.locator("#refund-result")).toBeVisible({timeout:10000});
    const refundResult = page.locator("#refund-result");
    const isEligible = (await refundResult.innerText()).includes("Eligible for refund.");
    const isSingleTicket = (await refundResult.innerText()).includes("Single-ticket bookings qualify for a full refund.");
    console.log("Refund eligible:", isEligible);
    console.log("Single-ticket message present:", isSingleTicket); 
    await page.locator("#nav-events").click();
    await page.waitForLoadState("networkidle");
    await page.getByTestId("event-card").first().waitFor();
    await page.getByTestId("event-card").first().getByTestId("book-now-btn").click();
    await page.waitForLoadState('networkidle');
    await page.locator(".mb-4").first().waitFor();
    await page.getByRole('button',{name:'+'}).click();
    await page.getByRole('button',{name:'+'}).click();
    await page.getByLabel("Full Name").fill(name);
    await page.getByLabel("Email").fill(email);
    await page.getByLabel("Phone Number").fill(phno);
    await page.locator("#confirm-booking").click();
    await page.locator("a[href='/bookings']").nth(1).click();
    await page.waitForLoadState('networkidle');
    await page.locator("#booking-card").first().waitFor();
    await expect(page.getByText('My Bookings').nth(1)).toBeVisible();
    console.log(await page.getByText('My Bookings').nth(1).textContent());
    await page.getByText("View Details").first().click();
    await expect(page.getByText('Event Details')).toBeVisible();
    console.log(await page.getByText('Event Details').textContent());
    await page.getByTestId("check-refund-btn").click();
    await expect(page.locator("#refund-result")).toBeVisible({timeout:10000});
    const refundResult1 = page.locator("#refund-result");
    const isEligible1 = (await refundResult1.innerText()).includes("Not eligible for refund.");
    const isThreeTicket = (await refundResult1.innerText()).includes(" Group bookings (3 tickets) are non-refundable");
    console.log("Refund eligible:", isEligible1);
    console.log("3-ticket message present:", isThreeTicket); 
    //await page.pause();
});