import { createRepository } from './repository.js';
import { createPublisher } from './events.js';
import { createSearchEntryService } from './searchEntryService.js';
import { routes } from './routes.js';

// Puts the search service together. `bus` is the shared message bus (see shared/bus.js).
export function start(bus) {
  const repository = createRepository();
  const publisher = createPublisher(bus);
  const searchEntryService = createSearchEntryService({ repository, publisher });
  return { searchEntryService, routes: routes(searchEntryService) };
}
