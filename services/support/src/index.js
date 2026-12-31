import { createRepository } from './repository.js';
import { createPublisher } from './events.js';
import { createTicketService } from './ticketService.js';
import { routes } from './routes.js';

// Puts the support service together. `bus` is the shared message bus (see shared/bus.js).
export function start(bus) {
  const repository = createRepository();
  const publisher = createPublisher(bus);
  const ticketService = createTicketService({ repository, publisher });
  return { ticketService, routes: routes(ticketService) };
}
