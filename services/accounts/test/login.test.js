import test from 'node:test';
import assert from 'node:assert/strict';
import { createLogin } from '../src/login.js';
import { hash } from '../src/passwords.js';

test('accounts: the right password logs a customer in', async () => {
  const anna = { name: 'Anna', hash: await hash('blue-bike-42') };
  const login = createLogin(new Map([['anna@example.com', anna]]));
  assert.deepEqual(await login('anna@example.com', 'blue-bike-42'), { ok: true, name: 'Anna' });
  assert.ok(anna.lastLoginAt);
});
