import { createRepository } from './repository.js';
import { createPublisher } from './events.js';
import { createStockItemService } from './stockItemService.js';
import { routes } from './routes.js';

// Puts the inventory service together. `bus` is the shared message bus (see shared/bus.js).
export function start(bus) {
  const repository = createRepository();
  const publisher = createPublisher(bus);
  const stockItemService = createStockItemService({ repository, publisher });
  return { stockItemService, routes: routes(stockItemService) };
}
