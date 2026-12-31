import { createRepository } from './repository.js';
import { createPublisher } from './events.js';
import { createOrderService } from './orderService.js';
import { createReturns } from './returns.js';
import { routes } from './routes.js';

// Puts the orders service together. `bus` is the shared message bus (see shared/bus.js).
export function start(bus) {
  const repository = createRepository();
  const publisher = createPublisher(bus);
  const orderService = createOrderService({ repository, publisher });
  const returns = createReturns({ orderService, bus });

  // POST /orders/:id/state with "returned" is a return, so the customer gets the money back.
  const moveTo = (id, state) => (state === 'returned' ? returns.accept(id, 'sent back') : orderService.moveTo(id, state));
  return { orderService, returns, routes: routes({ ...orderService, moveTo }) };
}
