import { config } from './config.js';
import { notFound, wrongState } from './errors.js';
import { validateCheckout, validatePage } from './validators.js';

// The allowed steps of a checkout: it only moves forward, one step at a time.
const steps = ['started', 'address', 'paying', 'done'];

export function createCheckoutService({ repository, publisher }) {
  async function get(id) {
    const checkout = await repository.find(id);
    if (!checkout) throw notFound(id);
    return checkout;
  }

  return {
    get,

    async create(input) {
      const checkout = await repository.insert(validateCheckout(input));
      await publisher.created(checkout);
      return checkout;
    },

    async list(query) {
      return repository.list({ ...validatePage(query, config), state: query?.state });
    },

    async moveTo(id, state) {
      const checkout = await get(id);
      const from = steps.indexOf(checkout.state);
      if (steps.indexOf(state) !== from + 1) throw wrongState(checkout.state, state);
      const moved = await repository.update(id, { state });
      await publisher.moved(moved, checkout.state);
      return moved;
    },
  };
}
