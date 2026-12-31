import test from 'node:test';
import assert from 'node:assert/strict';
import { createBus } from '../../../shared/bus.js';
import { createRepository } from '../src/repository.js';
import { createLedger } from '../src/ledger.js';
import { createProvider } from '../src/provider.js';
import { createReversals } from '../src/reversals.js';

async function setup() {
  const repository = createRepository();
  const charge = await repository.insert({ orderId: 'o1', amountCents: 5000, currency: 'EUR' });
  await repository.update(charge.id, { state: 'captured' });
  return { charge, reversals: createReversals({ repository, provider: createProvider(), ledger: createLedger(), bus: createBus() }) };
}

test('payment: a charge can be given back in parts', async () => {
  const { charge, reversals } = await setup();
  assert.equal((await reversals.reverse(charge.id, 2000, 'too small')).left, 3000);
  assert.equal((await reversals.reverse(charge.id, 3000, 'too small')).left, 0);
});

test('payment: two requests at once are paid only once', async () => {
  const { charge, reversals } = await setup();
  const both = await Promise.allSettled([reversals.reverse(charge.id, 5000, 'a'), reversals.reverse(charge.id, 5000, 'b')]);
  assert.deepEqual(both.map((r) => r.status), ['fulfilled', 'rejected']);
});

test('payment: never gives back more than was paid', async () => {
  const { charge, reversals } = await setup();
  await assert.rejects(reversals.reverse(charge.id, 5001, 'mistake'), (error) => error.status === 422);
});
