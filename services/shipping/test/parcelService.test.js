import test from 'node:test';
import assert from 'node:assert/strict';
import { createBus } from '../../../shared/bus.js';
import { start } from '../src/index.js';
import { shipsFree } from '../src/parcelService.js';

const good = { orderId: 'demo', weightGrams: 3, carrier: 'demo' };

test('shipping: orders over 50 USD ship for free', () => {
  assert.equal(shipsFree({ totalCents: 5000, currency: 'USD' }), false);
  assert.equal(shipsFree({ totalCents: 5001, currency: 'USD' }), true);
});

test('shipping: a new parcel starts as label', async () => {
  const { parcelService } = start(createBus());
  const made = await parcelService.create(good);
  assert.equal(made.state, 'label');
  assert.deepEqual(await parcelService.get(made.id), made);
});

test('shipping: a wrong parcel is refused with every problem named', async () => {
  const { parcelService } = start(createBus());
  await assert.rejects(parcelService.create({ weightGrams: -1 }), (error) => error.status === 422 && error.details.problems.length === 3);
});

test('shipping: a parcel moves one step at a time', async () => {
  const { parcelService } = start(createBus());
  const made = await parcelService.create(good);
  assert.equal((await parcelService.moveTo(made.id, 'handedOver')).state, 'handedOver');
  await assert.rejects(parcelService.moveTo(made.id, 'label'), (error) => error.status === 409);
});
