// What the support service tells the others. Listeners live in their own services; this file only names the messages.
export const topics = {
  created: 'support.ticket.created',
  waiting: 'support.ticket.waiting',
  solved: 'support.ticket.solved',
};

export function createPublisher(bus) {
  return {
    async created(ticket) {
      await bus.publish(topics.created, { id: ticket.id, at: ticket.createdAt });
    },
    async moved(ticket, from) {
      const topic = topics[ticket.state];
      if (topic) await bus.publish(topic, { id: ticket.id, from, to: ticket.state, at: ticket.updatedAt });
    },
  };
}
