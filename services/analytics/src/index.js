import { createRepository } from './repository.js';
import { createPublisher } from './events.js';
import { createEventService } from './eventService.js';
import { routes } from './routes.js';

// Puts the analytics service together. `bus` is the shared message bus (see shared/bus.js).
export function start(bus) {
  const repository = createRepository();
  const publisher = createPublisher(bus);
  const eventService = createEventService({ repository, publisher });
  return { eventService, routes: routes(eventService) };
}
