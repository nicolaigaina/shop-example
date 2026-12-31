import test from 'node:test';
import assert from 'node:assert/strict';
import { createBus } from '../../../shared/bus.js';
import { start } from '../src/index.js';

const good = { productId: 'demo', words: 'demo', rank: 3 };

test('search: a new searchEntry starts as indexed', async () => {
  const { searchEntryService } = start(createBus());
  const made = await searchEntryService.create(good);
  assert.equal(made.state, 'indexed');
  assert.deepEqual(await searchEntryService.get(made.id), made);
});

test('search: a wrong searchEntry is refused with every problem named', async () => {
  const { searchEntryService } = start(createBus());
  await assert.rejects(searchEntryService.create({ rank: -1 }), (error) => error.status === 422 && error.details.problems.length === 3);
});

test('search: a searchEntry moves one step at a time', async () => {
  const { searchEntryService } = start(createBus());
  const made = await searchEntryService.create(good);
  assert.equal((await searchEntryService.moveTo(made.id, 'stale')).state, 'stale');
  await assert.rejects(searchEntryService.moveTo(made.id, 'indexed'), (error) => error.status === 409);
});
