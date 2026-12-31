import test from 'node:test';
import assert from 'node:assert/strict';
import { createBus } from '../../../shared/bus.js';
import { start } from '../src/index.js';

const good = { customerId: 'demo', subject: 'demo', priority: 3 };

test('support: a new ticket starts as open', async () => {
  const { ticketService } = start(createBus());
  const made = await ticketService.create(good);
  assert.equal(made.state, 'open');
  assert.deepEqual(await ticketService.get(made.id), made);
});

test('support: a wrong ticket is refused with every problem named', async () => {
  const { ticketService } = start(createBus());
  await assert.rejects(ticketService.create({ priority: -1 }), (error) => error.status === 422 && error.details.problems.length === 3);
});

test('support: a ticket moves one step at a time', async () => {
  const { ticketService } = start(createBus());
  const made = await ticketService.create(good);
  assert.equal((await ticketService.moveTo(made.id, 'waiting')).state, 'waiting');
  await assert.rejects(ticketService.moveTo(made.id, 'open'), (error) => error.status === 409);
});
