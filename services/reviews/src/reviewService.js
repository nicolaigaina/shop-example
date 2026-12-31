import { config } from './config.js';
import { notFound, wrongState } from './errors.js';
import { validateReview, validatePage } from './validators.js';

// The allowed steps of a review: it only moves forward, one step at a time.
const steps = ['waiting', 'published', 'rejected'];

export function createReviewService({ repository, publisher }) {
  async function get(id) {
    const review = await repository.find(id);
    if (!review) throw notFound(id);
    return review;
  }

  return {
    get,

    async create(input) {
      const review = await repository.insert(validateReview(input));
      await publisher.created(review);
      return review;
    },

    async list(query) {
      return repository.list({ ...validatePage(query, config), state: query?.state });
    },

    async moveTo(id, state) {
      const review = await get(id);
      const from = steps.indexOf(review.state);
      if (steps.indexOf(state) !== from + 1) throw wrongState(review.state, state);
      const moved = await repository.update(id, { state });
      await publisher.moved(moved, review.state);
      return moved;
    },
  };
}
