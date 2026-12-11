import { expect, test } from '@playwright/test';

import { RestfulBookerClient } from './client/RestfulBookerClient';
import { admin } from './test-data';

test.describe('auth', () => {
  test('health check answers ping', async ({ request }) => {
    const client = new RestfulBookerClient(request);

    expect(await client.ping()).toBe(201);
  });

  test('valid admin credentials return a token', async ({ request }) => {
    const client = new RestfulBookerClient(request);

    const { status, body } = await client.createToken(admin.username, admin.password);

    expect(status).toBe(200);
    expect(body.token).toBeTruthy();
  });

  test('wrong password is rejected with a reason', async ({ request }) => {
    const client = new RestfulBookerClient(request);

    const { status, body } = await client.createToken(admin.username, 'wrong-password');

    expect(status).toBe(200);
    expect(body.token).toBeUndefined();
    expect(body.reason).toBe('Bad credentials');
  });
});
