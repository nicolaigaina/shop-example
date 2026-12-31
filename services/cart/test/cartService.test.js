import test from 'node:test';
import assert from 'node:assert/strict';
import { createBus } from '../../../shared/bus.js';
import { start } from '../src/index.js';

const good = { customerId: 'demo', lineCount: 3, currency: 'dem' };

test('cart: a new cart starts as open', async () => {
  const { cartService } = start(createBus());
  const made = await cartService.create(good);
  assert.equal(made.state, 'open');
  assert.deepEqual(await cartService.get(made.id), made);
});

test('cart: a wrong cart is refused with every problem named', async () => {
  const { cartService } = start(createBus());
  await assert.rejects(cartService.create({ lineCount: -1 }), (error) => error.status === 422 && error.details.problems.length === 3);
});

test('cart: a cart moves one step at a time', async () => {
  const { cartService } = start(createBus());
  const made = await cartService.create(good);
  assert.equal((await cartService.moveTo(made.id, 'abandoned')).state, 'abandoned');
  await assert.rejects(cartService.moveTo(made.id, 'open'), (error) => error.status === 409);
});
