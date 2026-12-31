import test from 'node:test';
import assert from 'node:assert/strict';
import { createBus } from '../../../shared/bus.js';
import { start } from '../src/index.js';

const good = { orderId: 'demo', amountCents: 3, currency: 'dem' };

test('payment: a new charge starts as pending', async () => {
  const { chargeService } = start(createBus());
  const made = await chargeService.create(good);
  assert.equal(made.state, 'pending');
  assert.deepEqual(await chargeService.get(made.id), made);
});

test('payment: a wrong charge is refused with every problem named', async () => {
  const { chargeService } = start(createBus());
  await assert.rejects(chargeService.create({ amountCents: -1 }), (error) => error.status === 422 && error.details.problems.length === 3);
});

test('payment: a charge moves one step at a time', async () => {
  const { chargeService } = start(createBus());
  const made = await chargeService.create(good);
  assert.equal((await chargeService.moveTo(made.id, 'captured')).state, 'captured');
  await assert.rejects(chargeService.moveTo(made.id, 'pending'), (error) => error.status === 409);
});
