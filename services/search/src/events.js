// What the search service tells the others. Listeners live in their own services; this file only names the messages.
export const topics = {
  created: 'search.searchEntry.created',
  stale: 'search.searchEntry.stale',
};

export function createPublisher(bus) {
  return {
    async created(searchEntry) {
      await bus.publish(topics.created, { id: searchEntry.id, at: searchEntry.createdAt });
    },
    async moved(searchEntry, from) {
      const topic = topics[searchEntry.state];
      if (topic) await bus.publish(topic, { id: searchEntry.id, from, to: searchEntry.state, at: searchEntry.updatedAt });
    },
  };
}
