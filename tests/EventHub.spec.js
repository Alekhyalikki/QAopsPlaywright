import { test, expect } from '@playwright/test';

function futureDateValue() {
    const date = new Date();
    date.setDate(date.getDate() + 7);

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}T18:30`;
}

test('@Web Event Hub entire flow', async ({ page }) => {

    await page.goto("https://eventhub.rahulshettyacademy.com");

    const email = "jalekhya04@gmail.com";
    const pswd = "Alekhya@12345";
    const name = "Alekhya";
    const phno = "6281686484";
    const eventTitle = "Newly created event";

    // Login
    await page.locator("#email").fill(email);
    await page.locator("#password").fill(pswd);
    await page.locator("#login-btn").click();

    await page.getByTestId("event-card").first().waitFor();

    // Admin navigation
    await page.getByRole('button', { name: 'Admin' }).click();
    await page.locator("a[href='/admin/events']").first().click();

    // Create event
    await page.locator("#event-title-input").fill(eventTitle);
    await page.getByPlaceholder("Describe the event…").fill("Newly created event today");
    await page.locator("#category").selectOption("Concert");
    await page.locator("#city").fill("Hyderabad");
    await page.getByLabel("Venue").fill("Hitech city, Hyd, 500040");

    await page.getByLabel("Event Date & Time").fill(futureDateValue());
    await page.getByLabel("Price ($)").fill("100");
    await page.getByLabel("Total Seats").fill("50");
    await page.getByLabel("Image URL (optional)").fill("www.test.com");

    await page.locator("button[type='submit']").click();

    // Navigate to events
    await page.locator("#nav-events").click();
    await page.waitForLoadState("networkidle");

    const eventCard = page.getByTestId("event-card")
        .filter({ hasText: eventTitle });

    await expect(eventCard).toBeVisible({ timeout: 10000 });

    console.log("Event card found:", await eventCard.count());
    console.log("Card text:", await eventCard.innerText());

    // Check available seats
    const seatText = await eventCard.locator("span")
        .filter({ hasText: /seats\s+(left|available)/i })
        .innerText();

    console.log("Seat text:", seatText);

    const seatsBeforeBooking = parseInt(seatText.match(/\d+/)[0], 10);

    console.log("Seats before booking:", seatsBeforeBooking);

    // Book event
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

    // Verify booking
    await page.getByRole('button', { name: 'View My Bookings' }).click();
    await page.waitForLoadState('networkidle');

    await page.getByTestId("booking-card").first().waitFor();

    const bookingCard = page.getByTestId("booking-card").filter({
        has: page.locator(".booking-ref", { hasText: bookingRef })
    });

    await expect(bookingCard).toBeVisible();
    await expect(bookingCard).toContainText(eventTitle);

    // Verify available seats after booking
    await page.locator("#nav-events").click();
    await page.waitForLoadState("networkidle");

    await expect(eventCard).toBeVisible();

    const seatsAfterBooking = seatsBeforeBooking - 1;

    const availableSeats = eventCard.locator("span")
        .filter({ hasText: /seats\s+(left|available)/i });

    await expect(availableSeats).toHaveText(
        new RegExp(`^${seatsAfterBooking}\\s+seats\\s+(left!?|available)$`, 'i'),
        { timeout: 10000 }
    );

    console.log("Seats before booking:", seatsBeforeBooking);
    console.log("Seats after booking:", seatsAfterBooking);
});


test.skip('Refund eligibility check', async ({ page }) => {

    await page.goto("https://eventhub.rahulshettyacademy.com");

    const email = "jalekhya04@gmail.com";
    const pswd = "Alekhya@12345";
    const name = "Alekhya";
    const phno = "6281686484";

    // Login
    await page.locator("#email").fill(email);
    await page.locator("#password").fill(pswd);
    await page.locator("#login-btn").click();

    // Wait for events after login
    await page.getByTestId("event-card").first().waitFor();

    // Select an event with available seats
    const availableEvent1 = page.getByTestId("event-card")
        .filter({
            has: page.locator('a[data-testid="book-now-btn"]:not([aria-disabled="true"])')
        })
        .first();

    await expect(availableEvent1).toBeVisible();

    // Book one ticket
    await availableEvent1.getByTestId("book-now-btn").click();

    await page.waitForLoadState('networkidle');
    await page.locator(".shadow-lg").waitFor();

    await expect(page.locator("#ticket-count")).toHaveText("1");

    await page.getByLabel("Full Name").fill(name);
    await page.getByLabel("Email").fill(email);
    await page.getByLabel("Phone Number").fill(phno);

    await page.locator("#confirm-booking").click();

    // Navigate to bookings
    await page.locator("a[href='/bookings']").nth(1).click();
    await page.waitForLoadState('networkidle');

    await page.locator("#booking-card").first().waitFor();

    await expect(page.getByText('My Bookings').nth(1)).toBeVisible();

    console.log(await page.getByText('My Bookings').nth(1).textContent());

    // View booking details
    await page.getByText("View Details").first().click();

    await expect(page.getByText('Event Details')).toBeVisible();

    console.log(await page.getByText('Event Details').textContent());

    const bookingReference = await page.locator('span.font-mono').nth(1).innerText();
    const eventName = await page.locator("h1.text-2xl").innerText();

    console.log("Booking reference:", bookingReference);
    console.log("Event name:", eventName);

    if (bookingReference[0] === eventName[0]) {
        console.log("First characters are same");
    } else {
        console.log("First characters are not same");
    }

    // Check single-ticket refund
    await page.getByTestId("check-refund-btn").click();

    await expect(page.locator("#refund-result")).toBeVisible({ timeout: 10000 });

    const refundResult = page.locator("#refund-result");

    const isEligible = (await refundResult.innerText())
        .includes("Eligible for refund.");

    const isSingleTicket = (await refundResult.innerText())
        .includes("Single-ticket bookings qualify for a full refund.");

    console.log("Refund eligible:", isEligible);
    console.log("Single-ticket message present:", isSingleTicket);

    // Navigate back to events
    await page.locator("#nav-events").click();
    await page.waitForLoadState("networkidle");

    await page.getByTestId("event-card").first().waitFor();

    // Find an event with at least 3 available seats
    const eventCards = page.getByTestId("event-card");

    let selectedEvent = null;

    for (let i = 0; i < await eventCards.count(); i++) {

        const card = eventCards.nth(i);
        const bookButton = card.getByTestId("book-now-btn");

        if (await bookButton.isEnabled()) {

            const seatLocator = card.locator("span")
                .filter({ hasText: /seats\s+(left|available)/i });

            // Skip cards that do not display seat information
            if (await seatLocator.count() === 0) {
                continue;
            }

            const seatText = await seatLocator.first().innerText();

            const seats = parseInt(seatText.match(/\d+/)?.[0] || "0", 10);

            console.log("Checking event:", await card.innerText());
            console.log("Available seats:", seats);

            if (seats >= 3) {
                selectedEvent = card;
                break;
            }
        }
    }

    expect(selectedEvent).not.toBeNull();

    // Book another event
    await selectedEvent.getByTestId("book-now-btn").click();

    await page.waitForLoadState('networkidle');
    await page.locator(".mb-4").first().waitFor();

    // Increase ticket count to 3
    await page.getByRole('button', { name: '+' }).click();
    await page.getByRole('button', { name: '+' }).click();

    await expect(page.locator("#ticket-count")).toHaveText("3");

    await page.getByLabel("Full Name").fill(name);
    await page.getByLabel("Email").fill(email);
    await page.getByLabel("Phone Number").fill(phno);

    await page.locator("#confirm-booking").click();

    // Navigate to bookings
    await page.locator("a[href='/bookings']").nth(1).click();
    await page.waitForLoadState('networkidle');

    await page.locator("#booking-card").first().waitFor();

    await expect(page.getByText('My Bookings').nth(1)).toBeVisible();

    console.log(await page.getByText('My Bookings').nth(1).textContent());

    // View booking details
    await page.getByText("View Details").first().click();

    await expect(page.getByText('Event Details')).toBeVisible();

    console.log(await page.getByText('Event Details').textContent());

    // Check three-ticket refund
    await page.getByTestId("check-refund-btn").click();

    await expect(page.locator("#refund-result")).toBeVisible({ timeout: 10000 });

    const refundResult1 = page.locator("#refund-result");

    const isEligible1 = (await refundResult1.innerText())
        .includes("Not eligible for refund.");

    const isThreeTicket = (await refundResult1.innerText())
        .includes("Group bookings (3 tickets) are non-refundable");

    console.log("Refund eligible:", isEligible1);
    console.log("3-ticket message present:", isThreeTicket);
});
