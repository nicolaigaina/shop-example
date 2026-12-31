import { createRepository } from './repository.js';
import { createPublisher } from './events.js';
import { createCartService } from './cartService.js';
import { routes } from './routes.js';

// Puts the cart service together. `bus` is the shared message bus (see shared/bus.js).
export function start(bus) {
  const repository = createRepository();
  const publisher = createPublisher(bus);
  const cartService = createCartService({ repository, publisher });
  return { cartService, routes: routes(cartService) };
}
