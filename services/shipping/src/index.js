import { createRepository } from './repository.js';
import { createPublisher } from './events.js';
import { createParcelService } from './parcelService.js';
import { routes } from './routes.js';

// Puts the shipping service together. `bus` is the shared message bus (see shared/bus.js).
export function start(bus) {
  const repository = createRepository();
  const publisher = createPublisher(bus);
  const parcelService = createParcelService({ repository, publisher });
  return { parcelService, routes: routes(parcelService) };
}
