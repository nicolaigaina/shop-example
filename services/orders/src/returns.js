import { wrongState } from './errors.js';

// A customer sends an order back. This only marks the order and asks for the money to be returned; it moves no money.
export function createReturns({ orderService, bus }) {
  return {
    async accept(orderId, reason) {
      const order = await orderService.get(orderId);
      if (order.state !== 'delivered') throw wrongState(order.state, 'returned');
      await bus.publish('orders.refund.requested', { orderId, amountCents: order.totalCents, reason });
      return orderService.moveTo(orderId, 'returned');
    },
  };
}
