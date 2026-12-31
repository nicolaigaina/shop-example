import test from 'node:test';
import assert from 'node:assert/strict';
import { createBus } from '../../../shared/bus.js';
import { start } from '../src/index.js';

const good = { sku: 'demo', onHand: 3, warehouse: 'demo' };

test('inventory: a new stockItem starts as available', async () => {
  const { stockItemService } = start(createBus());
  const made = await stockItemService.create(good);
  assert.equal(made.state, 'available');
  assert.deepEqual(await stockItemService.get(made.id), made);
});

test('inventory: a wrong stockItem is refused with every problem named', async () => {
  const { stockItemService } = start(createBus());
  await assert.rejects(stockItemService.create({ onHand: -1 }), (error) => error.status === 422 && error.details.problems.length === 3);
});

test('inventory: a stockItem moves one step at a time', async () => {
  const { stockItemService } = start(createBus());
  const made = await stockItemService.create(good);
  assert.equal((await stockItemService.moveTo(made.id, 'low')).state, 'low');
  await assert.rejects(stockItemService.moveTo(made.id, 'available'), (error) => error.status === 409);
});
