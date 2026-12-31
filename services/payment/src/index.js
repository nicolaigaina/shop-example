import { createRepository } from './repository.js';
import { createPublisher } from './events.js';
import { createChargeService } from './chargeService.js';
import { createLedger } from './ledger.js';
import { createProvider } from './provider.js';
import { createReversals } from './reversals.js';
import { routes } from './routes.js';

// Puts the payment service together. `bus` is the shared message bus (see shared/bus.js).
export function start(bus) {
  const repository = createRepository();
  const publisher = createPublisher(bus);
  const chargeService = createChargeService({ repository, publisher });
  const reversals = createReversals({ repository, provider: createProvider(), ledger: createLedger(), bus });

  // The orders service asks, this service gives the money back.
  bus.subscribe('orders.refund.requested', async ({ orderId, amountCents, reason }) => {
    const charge = (await repository.byOrderId(orderId)).find((c) => c.state === 'captured');
    if (charge) await reversals.reverse(charge.id, amountCents, reason);
  });

  return { chargeService, reversals, routes: routes(chargeService) };
}
