import test from 'node:test';
import assert from 'node:assert/strict';
import { format } from './money.js';

test('shows prices like $12.00', () => assert.equal(format(1200, 'USD'), '$12.00'));
