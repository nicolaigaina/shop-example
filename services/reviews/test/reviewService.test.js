import test from 'node:test';
import assert from 'node:assert/strict';
import { createBus } from '../../../shared/bus.js';
import { start } from '../src/index.js';

const good = { productId: 'demo', stars: 3, text: 'demo' };

test('reviews: a new review starts as waiting', async () => {
  const { reviewService } = start(createBus());
  const made = await reviewService.create(good);
  assert.equal(made.state, 'waiting');
  assert.deepEqual(await reviewService.get(made.id), made);
});

test('reviews: a wrong review is refused with every problem named', async () => {
  const { reviewService } = start(createBus());
  await assert.rejects(reviewService.create({ stars: -1 }), (error) => error.status === 422 && error.details.problems.length === 3);
});

test('reviews: a review moves one step at a time', async () => {
  const { reviewService } = start(createBus());
  const made = await reviewService.create(good);
  assert.equal((await reviewService.moveTo(made.id, 'published')).state, 'published');
  await assert.rejects(reviewService.moveTo(made.id, 'waiting'), (error) => error.status === 409);
});
