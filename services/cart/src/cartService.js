import { config } from './config.js';
import { notFound, wrongState } from './errors.js';
import { validateCart, validatePage } from './validators.js';

// The allowed steps of a cart: it only moves forward, one step at a time.
const steps = ['open', 'abandoned', 'converted'];

export function createCartService({ repository, publisher }) {
  async function get(id) {
    const cart = await repository.find(id);
    if (!cart) throw notFound(id);
    return cart;
  }

  return {
    get,

    async create(input) {
      const cart = await repository.insert(validateCart(input));
      await publisher.created(cart);
      return cart;
    },

    async list(query) {
      return repository.list({ ...validatePage(query, config), state: query?.state });
    },

    async moveTo(id, state) {
      const cart = await get(id);
      const from = steps.indexOf(cart.state);
      if (steps.indexOf(state) !== from + 1) throw wrongState(cart.state, state);
      const moved = await repository.update(id, { state });
      await publisher.moved(moved, cart.state);
      return moved;
    },
  };
}
