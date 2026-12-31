import { config } from './config.js';
import { notFound, wrongState } from './errors.js';
import { validateSearchEntry, validatePage } from './validators.js';

// The allowed steps of a searchEntry: it only moves forward, one step at a time.
const steps = ['indexed', 'stale'];

export function createSearchEntryService({ repository, publisher }) {
  async function get(id) {
    const searchEntry = await repository.find(id);
    if (!searchEntry) throw notFound(id);
    return searchEntry;
  }

  return {
    get,

    async create(input) {
      const searchEntry = await repository.insert(validateSearchEntry(input));
      await publisher.created(searchEntry);
      return searchEntry;
    },

    async list(query) {
      return repository.list({ ...validatePage(query, config), state: query?.state });
    },

    async moveTo(id, state) {
      const searchEntry = await get(id);
      const from = steps.indexOf(searchEntry.state);
      if (steps.indexOf(state) !== from + 1) throw wrongState(searchEntry.state, state);
      const moved = await repository.update(id, { state });
      await publisher.moved(moved, searchEntry.state);
      return moved;
    },
  };
}
