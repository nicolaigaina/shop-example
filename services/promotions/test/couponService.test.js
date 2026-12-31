import test from 'node:test';
import assert from 'node:assert/strict';
import { createBus } from '../../../shared/bus.js';
import { start } from '../src/index.js';

const good = { code: 'demo', percentOff: 3, usesLeft: 3 };

test('promotions: a new coupon starts as planned', async () => {
  const { couponService } = start(createBus());
  const made = await couponService.create(good);
  assert.equal(made.state, 'planned');
  assert.deepEqual(await couponService.get(made.id), made);
});

test('promotions: a wrong coupon is refused with every problem named', async () => {
  const { couponService } = start(createBus());
  await assert.rejects(couponService.create({ percentOff: -1 }), (error) => error.status === 422 && error.details.problems.length === 3);
});

test('promotions: a coupon moves one step at a time', async () => {
  const { couponService } = start(createBus());
  const made = await couponService.create(good);
  assert.equal((await couponService.moveTo(made.id, 'active')).state, 'active');
  await assert.rejects(couponService.moveTo(made.id, 'planned'), (error) => error.status === 409);
});
