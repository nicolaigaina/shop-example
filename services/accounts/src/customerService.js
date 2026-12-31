import { config } from './config.js';
import { notFound, wrongState } from './errors.js';
import { validateCustomer, validatePage } from './validators.js';

// The allowed steps of a customer: it only moves forward, one step at a time.
const steps = ['new', 'verified', 'closed'];

export function createCustomerService({ repository, publisher }) {
  async function get(id) {
    const customer = await repository.find(id);
    if (!customer) throw notFound(id);
    return customer;
  }

  return {
    get,

    async create(input) {
      const customer = await repository.insert(validateCustomer(input));
      await publisher.created(customer);
      return customer;
    },

    async list(query) {
      return repository.list({ ...validatePage(query, config), state: query?.state });
    },

    async moveTo(id, state) {
      const customer = await get(id);
      const from = steps.indexOf(customer.state);
      if (steps.indexOf(state) !== from + 1) throw wrongState(customer.state, state);
      const moved = await repository.update(id, { state });
      await publisher.moved(moved, customer.state);
      return moved;
    },
  };
}
