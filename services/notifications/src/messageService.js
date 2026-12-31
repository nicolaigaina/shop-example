import { config } from './config.js';
import { notFound, wrongState } from './errors.js';
import { validateMessage, validatePage } from './validators.js';

// The allowed steps of a message: it only moves forward, one step at a time.
const steps = ['queued', 'sent', 'bounced'];

export function createMessageService({ repository, publisher }) {
  async function get(id) {
    const message = await repository.find(id);
    if (!message) throw notFound(id);
    return message;
  }

  return {
    get,

    async create(input) {
      const message = await repository.insert(validateMessage(input));
      await publisher.created(message);
      return message;
    },

    async list(query) {
      return repository.list({ ...validatePage(query, config), state: query?.state });
    },

    async moveTo(id, state) {
      const message = await get(id);
      const from = steps.indexOf(message.state);
      if (steps.indexOf(state) !== from + 1) throw wrongState(message.state, state);
      const moved = await repository.update(id, { state });
      await publisher.moved(moved, message.state);
      return moved;
    },
  };
}
