import test from 'node:test';
import assert from 'node:assert/strict';
import { createCache } from '../src/cache.js';

test('notifications: the cache forgets after its time', () => {
  let now = 0;
  const cache = createCache(30, () => now);
  cache.set('a', 1);
  assert.equal(cache.get('a'), 1);
  now = 30_001;
  assert.equal(cache.get('a'), undefined);
});
