// What the promotions service tells the others. Listeners live in their own services; this file only names the messages.
export const topics = {
  created: 'promotions.coupon.created',
  active: 'promotions.coupon.active',
  ended: 'promotions.coupon.ended',
};

export function createPublisher(bus) {
  return {
    async created(coupon) {
      await bus.publish(topics.created, { id: coupon.id, at: coupon.createdAt });
    },
    async moved(coupon, from) {
      const topic = topics[coupon.state];
      if (topic) await bus.publish(topic, { id: coupon.id, from, to: coupon.state, at: coupon.updatedAt });
    },
  };
}
