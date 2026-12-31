import { createRepository } from './repository.js';
import { createPublisher } from './events.js';
import { createCheckoutService } from './checkoutService.js';
import { routes } from './routes.js';

// Puts the checkout service together. `bus` is the shared message bus (see shared/bus.js).
export function start(bus) {
  const repository = createRepository();
  const publisher = createPublisher(bus);
  const checkoutService = createCheckoutService({ repository, publisher });
  return { checkoutService, routes: routes(checkoutService) };
}
