// What the checkout service tells the others. Listeners live in their own services; this file only names the messages.
export const topics = {
  created: 'checkout.checkout.created',
  address: 'checkout.checkout.address',
  paying: 'checkout.checkout.paying',
  done: 'checkout.checkout.done',
};

export function createPublisher(bus) {
  return {
    async created(checkout) {
      await bus.publish(topics.created, { id: checkout.id, at: checkout.createdAt });
    },
    async moved(checkout, from) {
      const topic = topics[checkout.state];
      if (topic) await bus.publish(topic, { id: checkout.id, from, to: checkout.state, at: checkout.updatedAt });
    },
  };
}
