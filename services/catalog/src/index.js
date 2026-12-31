import { createRepository } from './repository.js';
import { createPublisher } from './events.js';
import { createProductService } from './productService.js';
import { routes } from './routes.js';

// Puts the catalog service together. `bus` is the shared message bus (see shared/bus.js).
export function start(bus) {
  const repository = createRepository();
  const publisher = createPublisher(bus);
  const productService = createProductService({ repository, publisher });
  return { productService, routes: routes(productService) };
}
