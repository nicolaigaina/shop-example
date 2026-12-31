import { createRepository } from './repository.js';
import { createPublisher } from './events.js';
import { createMessageService } from './messageService.js';
import { routes } from './routes.js';

// Puts the notifications service together. `bus` is the shared message bus (see shared/bus.js).
export function start(bus) {
  const repository = createRepository();
  const publisher = createPublisher(bus);
  const messageService = createMessageService({ repository, publisher });

  // The money is on its way back: tell the customer (templates/refundSent.js).
  bus.subscribe('payment.reversal.done', ({ orderId }) => messageService.create({ to: `order:${orderId}`, template: 'refundSent', attempts: 1 }));

  return { messageService, routes: routes(messageService) };
}
