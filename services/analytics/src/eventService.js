import { config } from './config.js';
import { notFound, wrongState } from './errors.js';
import { validateEvent, validatePage } from './validators.js';

// The allowed steps of a event: it only moves forward, one step at a time.
const steps = ['raw', 'counted'];

export function createEventService({ repository, publisher }) {
  async function get(id) {
    const event = await repository.find(id);
    if (!event) throw notFound(id);
    return event;
  }

  return {
    get,

    async create(input) {
      const event = await repository.insert(validateEvent(input));
      await publisher.created(event);
      return event;
    },

    async list(query) {
      return repository.list({ ...validatePage(query, config), state: query?.state });
    },

    async moveTo(id, state) {
      const event = await get(id);
      const from = steps.indexOf(event.state);
      if (steps.indexOf(state) !== from + 1) throw wrongState(event.state, state);
      const moved = await repository.update(id, { state });
      await publisher.moved(moved, event.state);
      return moved;
    },
  };
}
