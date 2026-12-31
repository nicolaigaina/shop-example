// What the cart service tells the others. Listeners live in their own services; this file only names the messages.
export const topics = {
  created: 'cart.cart.created',
  abandoned: 'cart.cart.abandoned',
  converted: 'cart.cart.converted',
};

export function createPublisher(bus) {
  return {
    async created(cart) {
      await bus.publish(topics.created, { id: cart.id, at: cart.createdAt });
    },
    async moved(cart, from) {
      const topic = topics[cart.state];
      if (topic) await bus.publish(topic, { id: cart.id, from, to: cart.state, at: cart.updatedAt });
    },
  };
}
