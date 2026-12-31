import { config } from './config.js';
import { notFound, wrongState } from './errors.js';
import { validateCharge, validatePage } from './validators.js';

// The allowed steps of a charge: it only moves forward, one step at a time.
const steps = ['pending', 'captured', 'failed'];

export function createChargeService({ repository, publisher }) {
  async function get(id) {
    const charge = await repository.find(id);
    if (!charge) throw notFound(id);
    return charge;
  }

  return {
    get,

    async create(input) {
      const charge = await repository.insert(validateCharge(input));
      await publisher.created(charge);
      return charge;
    },

    async list(query) {
      return repository.list({ ...validatePage(query, config), state: query?.state });
    },

    async moveTo(id, state) {
      const charge = await get(id);
      const from = steps.indexOf(charge.state);
      if (steps.indexOf(state) !== from + 1) throw wrongState(charge.state, state);
      const moved = await repository.update(id, { state });
      await publisher.moved(moved, charge.state);
      return moved;
    },
  };
}
