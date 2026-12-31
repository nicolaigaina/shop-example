// What the catalog service tells the others. Listeners live in their own services; this file only names the messages.
export const topics = {
  created: 'catalog.product.created',
  listed: 'catalog.product.listed',
  hidden: 'catalog.product.hidden',
};

export function createPublisher(bus) {
  return {
    async created(product) {
      await bus.publish(topics.created, { id: product.id, at: product.createdAt });
    },
    async moved(product, from) {
      const topic = topics[product.state];
      if (topic) await bus.publish(topic, { id: product.id, from, to: product.state, at: product.updatedAt });
    },
  };
}
