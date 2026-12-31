import test from 'node:test';
import assert from 'node:assert/strict';
import { createBus } from '../../../shared/bus.js';
import { start } from '../src/index.js';

const good = { cartId: 'demo', totalCents: 3, country: 'de' };

test('checkout: a new checkout starts as started', async () => {
  const { checkoutService } = start(createBus());
  const made = await checkoutService.create(good);
  assert.equal(made.state, 'started');
  assert.deepEqual(await checkoutService.get(made.id), made);
});

test('checkout: a wrong checkout is refused with every problem named', async () => {
  const { checkoutService } = start(createBus());
  await assert.rejects(checkoutService.create({ totalCents: -1 }), (error) => error.status === 422 && error.details.problems.length === 3);
});

test('checkout: a checkout moves one step at a time', async () => {
  const { checkoutService } = start(createBus());
  const made = await checkoutService.create(good);
  assert.equal((await checkoutService.moveTo(made.id, 'address')).state, 'address');
  await assert.rejects(checkoutService.moveTo(made.id, 'started'), (error) => error.status === 409);
});
