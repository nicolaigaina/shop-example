// What the analytics service tells the others. Listeners live in their own services; this file only names the messages.
export const topics = {
  created: 'analytics.event.created',
  counted: 'analytics.event.counted',
};

export function createPublisher(bus) {
  return {
    async created(event) {
      await bus.publish(topics.created, { id: event.id, at: event.createdAt });
    },
    async moved(event, from) {
      const topic = topics[event.state];
      if (topic) await bus.publish(topic, { id: event.id, from, to: event.state, at: event.updatedAt });
    },
  };
}
