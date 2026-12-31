import test from 'node:test';
import assert from 'node:assert/strict';
import { createBus } from '../../../shared/bus.js';
import { start } from '../src/index.js';

const good = { to: 'demo', template: 'demo', attempts: 3 };

test('notifications: a new message starts as queued', async () => {
  const { messageService } = start(createBus());
  const made = await messageService.create(good);
  assert.equal(made.state, 'queued');
  assert.deepEqual(await messageService.get(made.id), made);
});

test('notifications: a wrong message is refused with every problem named', async () => {
  const { messageService } = start(createBus());
  await assert.rejects(messageService.create({ attempts: -1 }), (error) => error.status === 422 && error.details.problems.length === 3);
});

test('notifications: a message moves one step at a time', async () => {
  const { messageService } = start(createBus());
  const made = await messageService.create(good);
  assert.equal((await messageService.moveTo(made.id, 'sent')).state, 'sent');
  await assert.rejects(messageService.moveTo(made.id, 'queued'), (error) => error.status === 409);
});
