// What the reviews service tells the others. Listeners live in their own services; this file only names the messages.
export const topics = {
  created: 'reviews.review.created',
  published: 'reviews.review.published',
  rejected: 'reviews.review.rejected',
};

export function createPublisher(bus) {
  return {
    async created(review) {
      await bus.publish(topics.created, { id: review.id, at: review.createdAt });
    },
    async moved(review, from) {
      const topic = topics[review.state];
      if (topic) await bus.publish(topic, { id: review.id, from, to: review.state, at: review.updatedAt });
    },
  };
}
