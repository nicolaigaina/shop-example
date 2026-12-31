// What the accounts service tells the others. Listeners live in their own services; this file only names the messages.
export const topics = {
  created: 'accounts.customer.created',
  verified: 'accounts.customer.verified',
  closed: 'accounts.customer.closed',
};

export function createPublisher(bus) {
  return {
    async created(customer) {
      await bus.publish(topics.created, { id: customer.id, at: customer.createdAt });
    },
    async moved(customer, from) {
      const topic = topics[customer.state];
      if (topic) await bus.publish(topic, { id: customer.id, from, to: customer.state, at: customer.updatedAt });
    },
  };
}
