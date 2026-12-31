// What the orders service tells the others. Listeners live in their own services; this file only names the messages.
export const topics = {
  created: 'orders.order.created',
  packed: 'orders.order.packed',
  sent: 'orders.order.sent',
  delivered: 'orders.order.delivered',
  returned: 'orders.order.returned',
};

export function createPublisher(bus) {
  return {
    async created(order) {
      await bus.publish(topics.created, { id: order.id, at: order.createdAt });
    },
    async moved(order, from) {
      const topic = topics[order.state];
      if (topic) await bus.publish(topic, { id: order.id, from, to: order.state, at: order.updatedAt });
    },
  };
}
