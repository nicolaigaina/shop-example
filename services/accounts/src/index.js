import { createRepository } from './repository.js';
import { createPublisher } from './events.js';
import { createCustomerService } from './customerService.js';
import { routes } from './routes.js';

// Puts the accounts service together. `bus` is the shared message bus (see shared/bus.js).
export function start(bus) {
  const repository = createRepository();
  const publisher = createPublisher(bus);
  const customerService = createCustomerService({ repository, publisher });
  return { customerService, routes: routes(customerService) };
}
