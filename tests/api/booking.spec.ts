import { expect, test } from '@playwright/test';

import { RestfulBookerClient, sampleBooking } from './client/RestfulBookerClient';
import { admin } from './test-data';

test.describe('booking', () => {
  test('full lifecycle: create, read, update, patch, delete', async ({ request }) => {
    const client = new RestfulBookerClient(request);
    const token = (await client.createToken(admin.username, admin.password)).body.token;
    expect(token).toBeTruthy();

    const booking = sampleBooking();

    const { status: createStatus, body: created } = await client.createBooking(booking);
    expect(createStatus).toBe(200);
    expect(created.bookingid).toBeGreaterThan(0);
    expect(created.booking).toEqual(booking);
    const bookingId = created.bookingid;

    // Whatever happens below, the shared demo service keeps no test data.
    try {
      await test.step('created booking can be read back and found in the listing', async () => {
        const { status, body } = await client.getBooking(bookingId);
        expect(status).toBe(200);
        expect(body).toEqual(booking);

        const ids = await client.getBookingIds({
          firstname: booking.firstname,
          lastname: booking.lastname,
        });
        expect(ids).toContain(bookingId);
      });

      await test.step('full update replaces every field', async () => {
        const updated = sampleBooking({
          firstname: 'Updated',
          totalprice: 314,
          depositpaid: false,
          bookingdates: { checkin: '2027-01-05', checkout: '2027-01-09' },
        });
        const { status, body } = await client.updateBooking(bookingId, updated, token!);
        expect(status).toBe(200);
        expect(body).toEqual(updated);
      });

      await test.step('patch changes only the given fields', async () => {
        const { status, body } = await client.partialUpdateBooking(
          bookingId,
          { firstname: 'Patched' },
          token!,
        );
        expect(status).toBe(200);
        expect(body.firstname).toBe('Patched');
        expect(body.totalprice).toBe(314);
      });

      await test.step('delete removes the booking', async () => {
        expect(await client.deleteBooking(bookingId, token!)).toBe(201);

        const { status } = await client.getBooking(bookingId);
        expect(status).toBe(404);
      });
    } finally {
      await client.deleteBooking(bookingId, token!);
    }
  });

  test('reading a booking that does not exist returns 404', async ({ request }) => {
    const client = new RestfulBookerClient(request);

    const { status } = await client.getBooking(2_147_483_647);

    expect(status).toBe(404);
  });

  test('mutating without a token is forbidden', async ({ request }) => {
    const client = new RestfulBookerClient(request);
    const { body: created } = await client.createBooking(sampleBooking());

    try {
      const put = await request.put(`/booking/${created.bookingid}`, { data: sampleBooking() });
      expect(put.status()).toBe(403);

      const del = await request.delete(`/booking/${created.bookingid}`);
      expect(del.status()).toBe(403);
    } finally {
      // The forbidden checks deliberately use no token; cleanup uses one.
      const token = (await client.createToken(admin.username, admin.password)).body.token;
      await client.deleteBooking(created.bookingid, token!);
    }
  });
});
