import test from 'node:test';
import assert from 'node:assert/strict';
import { createBus } from '../../../shared/bus.js';
import { start as startOrders } from '../../orders/src/index.js';
import { start as startNotifications } from '../../notifications/src/index.js';
import { start as startPayment } from '../src/index.js';

test('payment: an order sent back is paid back and the customer is told', async () => {
  const bus = createBus();
  const { orderService, routes } = startOrders(bus);
  const { chargeService } = startPayment(bus);
  startNotifications(bus);
  const order = await orderService.create({ customerId: 'demo', totalCents: 3, currency: 'dem' });
  for (const state of ['packed', 'sent', 'delivered']) await orderService.moveTo(order.id, state);
  const charge = await chargeService.create({ orderId: order.id, amountCents: order.totalCents, currency: 'EUR' });
  await chargeService.moveTo(charge.id, 'captured');
  const change = routes.find((r) => r.path === '/orders/:id/state');
  assert.equal((await change.handle({ params: { id: order.id }, body: { state: 'returned' } })).body.state, 'returned');
  const topics = bus.sent.map((s) => s.topic);
  assert.ok(topics.includes('payment.reversal.done'));
  assert.ok(topics.includes('notifications.message.created'));
});
