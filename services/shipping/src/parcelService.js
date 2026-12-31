import { config } from './config.js';
import { notFound, wrongState } from './errors.js';
import { validateParcel, validatePage } from './validators.js';

// The allowed steps of a parcel: it only moves forward, one step at a time.
const steps = ['label', 'handedOver', 'inTransit', 'arrived'];

export const shipsFree = ({ totalCents, currency }) => currency === 'USD' && totalCents > 5000;

export function createParcelService({ repository, publisher }) {
  async function get(id) {
    const parcel = await repository.find(id);
    if (!parcel) throw notFound(id);
    return parcel;
  }

  return {
    get,

    async create(input) {
      const parcel = await repository.insert(validateParcel(input));
      await publisher.created(parcel);
      return parcel;
    },

    async list(query) {
      return repository.list({ ...validatePage(query, config), state: query?.state });
    },

    async moveTo(id, state) {
      const parcel = await get(id);
      const from = steps.indexOf(parcel.state);
      if (steps.indexOf(state) !== from + 1) throw wrongState(parcel.state, state);
      const moved = await repository.update(id, { state });
      await publisher.moved(moved, parcel.state);
      return moved;
    },
  };
}
