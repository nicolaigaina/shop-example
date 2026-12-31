import test from 'node:test';
import assert from 'node:assert/strict';
import { createBus } from '../../../shared/bus.js';
import { start } from '../src/index.js';

const good = { customerId: 'demo', totalCents: 3, currency: 'dem' };

test('orders: a new order starts as placed', async () => {
  const { orderService } = start(createBus());
  const made = await orderService.create(good);
  assert.equal(made.state, 'placed');
  assert.deepEqual(await orderService.get(made.id), made);
});

test('orders: a wrong order is refused with every problem named', async () => {
  const { orderService } = start(createBus());
  await assert.rejects(orderService.create({ totalCents: -1 }), (error) => error.status === 422 && error.details.problems.length === 3);
});

test('orders: a order moves one step at a time', async () => {
  const { orderService } = start(createBus());
  const made = await orderService.create(good);
  assert.equal((await orderService.moveTo(made.id, 'packed')).state, 'packed');
  await assert.rejects(orderService.moveTo(made.id, 'placed'), (error) => error.status === 409);
});
