// What the shipping service tells the others. Listeners live in their own services; this file only names the messages.
export const topics = {
  created: 'shipping.parcel.created',
  handedOver: 'shipping.parcel.handedOver',
  inTransit: 'shipping.parcel.inTransit',
  arrived: 'shipping.parcel.arrived',
};

export function createPublisher(bus) {
  return {
    async created(parcel) {
      await bus.publish(topics.created, { id: parcel.id, at: parcel.createdAt });
    },
    async moved(parcel, from) {
      const topic = topics[parcel.state];
      if (topic) await bus.publish(topic, { id: parcel.id, from, to: parcel.state, at: parcel.updatedAt });
    },
  };
}
