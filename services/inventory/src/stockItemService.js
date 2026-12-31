import { config } from './config.js';
import { notFound, wrongState } from './errors.js';
import { validateStockItem, validatePage } from './validators.js';

// The allowed steps of a stockItem: it only moves forward, one step at a time.
const steps = ['available', 'low', 'out'];

export function createStockItemService({ repository, publisher }) {
  async function get(id) {
    const stockItem = await repository.find(id);
    if (!stockItem) throw notFound(id);
    return stockItem;
  }

  return {
    get,

    async create(input) {
      const stockItem = await repository.insert(validateStockItem(input));
      await publisher.created(stockItem);
      return stockItem;
    },

    async list(query) {
      return repository.list({ ...validatePage(query, config), state: query?.state });
    },

    async moveTo(id, state) {
      const stockItem = await get(id);
      const from = steps.indexOf(stockItem.state);
      if (steps.indexOf(state) !== from + 1) throw wrongState(stockItem.state, state);
      const moved = await repository.update(id, { state });
      await publisher.moved(moved, stockItem.state);
      return moved;
    },
  };
}
