import { config } from './config.js';
import { notFound, wrongState } from './errors.js';
import { validateOrder, validatePage } from './validators.js';

// The allowed steps of a order: it only moves forward, one step at a time.
const steps = ['placed', 'packed', 'sent', 'delivered', 'returned'];

export function createOrderService({ repository, publisher }) {
  async function get(id) {
    const order = await repository.find(id);
    if (!order) throw notFound(id);
    return order;
  }

  return {
    get,

    async create(input) {
      const order = await repository.insert(validateOrder(input));
      await publisher.created(order);
      return order;
    },

    async list(query) {
      return repository.list({ ...validatePage(query, config), state: query?.state });
    },

    async moveTo(id, state) {
      const order = await get(id);
      const from = steps.indexOf(order.state);
      if (steps.indexOf(state) !== from + 1) throw wrongState(order.state, state);
      const moved = await repository.update(id, { state });
      await publisher.moved(moved, order.state);
      return moved;
    },
  };
}
