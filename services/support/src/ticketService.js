import { config } from './config.js';
import { notFound, wrongState } from './errors.js';
import { validateTicket, validatePage } from './validators.js';

// The allowed steps of a ticket: it only moves forward, one step at a time.
const steps = ['open', 'waiting', 'solved'];

export function createTicketService({ repository, publisher }) {
  async function get(id) {
    const ticket = await repository.find(id);
    if (!ticket) throw notFound(id);
    return ticket;
  }

  return {
    get,

    async create(input) {
      const ticket = await repository.insert(validateTicket(input));
      await publisher.created(ticket);
      return ticket;
    },

    async list(query) {
      return repository.list({ ...validatePage(query, config), state: query?.state });
    },

    async moveTo(id, state) {
      const ticket = await get(id);
      const from = steps.indexOf(ticket.state);
      if (steps.indexOf(state) !== from + 1) throw wrongState(ticket.state, state);
      const moved = await repository.update(id, { state });
      await publisher.moved(moved, ticket.state);
      return moved;
    },
  };
}
