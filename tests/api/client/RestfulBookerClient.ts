import type { APIRequestContext } from '@playwright/test';

export interface BookingDates {
  checkin: string;
  checkout: string;
}

export interface Booking {
  firstname: string;
  lastname: string;
  totalprice: number;
  depositpaid: boolean;
  bookingdates: BookingDates;
  additionalneeds?: string;
}

export interface CreatedBooking {
  bookingid: number;
  booking: Booking;
}

/** A response with its status next to its parsed body, so tests can assert both. */
export interface ApiResult<T> {
  status: number;
  body: T;
}

/**
 * Typed client for the Restful Booker demo service
 * (https://restful-booker.herokuapp.com/apidoc/index.html).
 */
export class RestfulBookerClient {
  constructor(private readonly request: APIRequestContext) {}

  async ping(): Promise<number> {
    const response = await this.request.get('/ping');
    return response.status();
  }

  async createToken(
    username: string,
    password: string,
  ): Promise<ApiResult<{ token?: string; reason?: string }>> {
    const response = await this.request.post('/auth', {
      data: { username, password },
    });
    return { status: response.status(), body: await response.json() };
  }

  async getBookingIds(filters: Partial<Booking> = {}): Promise<number[]> {
    const params = Object.fromEntries(
      Object.entries(filters).map(([key, value]) => [key, String(value)]),
    );
    const response = await this.request.get('/booking', { params });
    const entries = (await response.json()) as { bookingid: number }[];
    return entries.map((entry) => entry.bookingid);
  }

  async createBooking(booking: Booking): Promise<ApiResult<CreatedBooking>> {
    const response = await this.request.post('/booking', { data: booking });
    return { status: response.status(), body: await response.json() };
  }

  async getBooking(id: number): Promise<ApiResult<Booking>> {
    const response = await this.request.get(`/booking/${id}`, {
      headers: { Accept: 'application/json' },
    });
    return {
      status: response.status(),
      body: response.ok() ? await response.json() : await response.text(),
    };
  }

  async updateBooking(id: number, booking: Booking, token: string): Promise<ApiResult<Booking>> {
    const response = await this.request.put(`/booking/${id}`, {
      data: booking,
      headers: { Cookie: `token=${token}`, Accept: 'application/json' },
    });
    return { status: response.status(), body: await response.json() };
  }

  async partialUpdateBooking(
    id: number,
    partial: Partial<Booking>,
    token: string,
  ): Promise<ApiResult<Booking>> {
    const response = await this.request.patch(`/booking/${id}`, {
      data: partial,
      headers: { Cookie: `token=${token}`, Accept: 'application/json' },
    });
    return { status: response.status(), body: await response.json() };
  }

  async deleteBooking(id: number, token: string): Promise<number> {
    const response = await this.request.delete(`/booking/${id}`, {
      headers: { Cookie: `token=${token}` },
    });
    return response.status();
  }
}

export function sampleBooking(overrides: Partial<Booking> = {}): Booking {
  return {
    firstname: 'Jeet',
    lastname: 'Bangoria',
    totalprice: 142,
    depositpaid: true,
    bookingdates: { checkin: '2026-12-20', checkout: '2026-12-27' },
    additionalneeds: 'Late check-in',
    ...overrides,
  };
}
