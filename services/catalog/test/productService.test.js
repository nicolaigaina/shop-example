import test from 'node:test';
import assert from 'node:assert/strict';
import { createBus } from '../../../shared/bus.js';
import { start } from '../src/index.js';

const good = { title: 'demo', priceCents: 3, sku: 'demo' };

test('catalog: a new product starts as draft', async () => {
  const { productService } = start(createBus());
  const made = await productService.create(good);
  assert.equal(made.state, 'draft');
  assert.deepEqual(await productService.get(made.id), made);
});

test('catalog: a wrong product is refused with every problem named', async () => {
  const { productService } = start(createBus());
  await assert.rejects(productService.create({ priceCents: -1 }), (error) => error.status === 422 && error.details.problems.length === 3);
});

test('catalog: a product moves one step at a time', async () => {
  const { productService } = start(createBus());
  const made = await productService.create(good);
  assert.equal((await productService.moveTo(made.id, 'listed')).state, 'listed');
  await assert.rejects(productService.moveTo(made.id, 'draft'), (error) => error.status === 409);
});
