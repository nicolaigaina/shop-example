import { config } from './config.js';
import { notFound, wrongState } from './errors.js';
import { validateProduct, validatePage } from './validators.js';

// The allowed steps of a product: it only moves forward, one step at a time.
const steps = ['draft', 'listed', 'hidden'];

export function createProductService({ repository, publisher }) {
  async function get(id) {
    const product = await repository.find(id);
    if (!product) throw notFound(id);
    return product;
  }

  return {
    get,

    async create(input) {
      const product = await repository.insert(validateProduct(input));
      await publisher.created(product);
      return product;
    },

    async list(query) {
      return repository.list({ ...validatePage(query, config), state: query?.state });
    },

    async moveTo(id, state) {
      const product = await get(id);
      const from = steps.indexOf(product.state);
      if (steps.indexOf(state) !== from + 1) throw wrongState(product.state, state);
      const moved = await repository.update(id, { state });
      await publisher.moved(moved, product.state);
      return moved;
    },
  };
}
