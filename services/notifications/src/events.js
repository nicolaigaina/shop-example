// What the notifications service tells the others. Listeners live in their own services; this file only names the messages.
export const topics = {
  created: 'notifications.message.created',
  sent: 'notifications.message.sent',
  bounced: 'notifications.message.bounced',
};

export function createPublisher(bus) {
  return {
    async created(message) {
      await bus.publish(topics.created, { id: message.id, at: message.createdAt });
    },
    async moved(message, from) {
      const topic = topics[message.state];
      if (topic) await bus.publish(topic, { id: message.id, from, to: message.state, at: message.updatedAt });
    },
  };
}
