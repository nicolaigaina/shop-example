import test from 'node:test';
import assert from 'node:assert/strict';
import { createBus } from '../../../shared/bus.js';
import { start } from '../src/index.js';

const good = { name: 'demo', source: 'demo', value: 3 };

test('analytics: a new event starts as raw', async () => {
  const { eventService } = start(createBus());
  const made = await eventService.create(good);
  assert.equal(made.state, 'raw');
  assert.deepEqual(await eventService.get(made.id), made);
});

test('analytics: a wrong event is refused with every problem named', async () => {
  const { eventService } = start(createBus());
  await assert.rejects(eventService.create({ value: -1 }), (error) => error.status === 422 && error.details.problems.length === 3);
});

test('analytics: a event moves one step at a time', async () => {
  const { eventService } = start(createBus());
  const made = await eventService.create(good);
  assert.equal((await eventService.moveTo(made.id, 'counted')).state, 'counted');
  await assert.rejects(eventService.moveTo(made.id, 'raw'), (error) => error.status === 409);
});
