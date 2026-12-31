// What the inventory service tells the others. Listeners live in their own services; this file only names the messages.
export const topics = {
  created: 'inventory.stockItem.created',
  low: 'inventory.stockItem.low',
  out: 'inventory.stockItem.out',
};

export function createPublisher(bus) {
  return {
    async created(stockItem) {
      await bus.publish(topics.created, { id: stockItem.id, at: stockItem.createdAt });
    },
    async moved(stockItem, from) {
      const topic = topics[stockItem.state];
      if (topic) await bus.publish(topic, { id: stockItem.id, from, to: stockItem.state, at: stockItem.updatedAt });
    },
  };
}
