// What the payment service tells the others. Listeners live in their own services; this file only names the messages.
export const topics = {
  created: 'payment.charge.created',
  captured: 'payment.charge.captured',
  failed: 'payment.charge.failed',
};

export function createPublisher(bus) {
  return {
    async created(charge) {
      await bus.publish(topics.created, { id: charge.id, at: charge.createdAt });
    },
    async moved(charge, from) {
      const topic = topics[charge.state];
      if (topic) await bus.publish(topic, { id: charge.id, from, to: charge.state, at: charge.updatedAt });
    },
  };
}
