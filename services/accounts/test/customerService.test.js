import test from 'node:test';
import assert from 'node:assert/strict';
import { createBus } from '../../../shared/bus.js';
import { start } from '../src/index.js';

const good = { email: 'demo', name: 'demo', locale: 'demo', orderCount: 3 };

test('accounts: a new customer starts as new', async () => {
  const { customerService } = start(createBus());
  const made = await customerService.create(good);
  assert.equal(made.state, 'new');
  assert.deepEqual(await customerService.get(made.id), made);
});

test('accounts: a wrong customer is refused with every problem named', async () => {
  const { customerService } = start(createBus());
  await assert.rejects(customerService.create({ orderCount: -1 }), (error) => error.status === 422 && error.details.problems.length === 4);
});

test('accounts: a customer moves one step at a time', async () => {
  const { customerService } = start(createBus());
  const made = await customerService.create(good);
  assert.equal((await customerService.moveTo(made.id, 'verified')).state, 'verified');
  await assert.rejects(customerService.moveTo(made.id, 'new'), (error) => error.status === 409);
});
