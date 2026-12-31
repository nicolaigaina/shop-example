import { createRepository } from './repository.js';
import { createPublisher } from './events.js';
import { createCouponService } from './couponService.js';
import { routes } from './routes.js';

// Puts the promotions service together. `bus` is the shared message bus (see shared/bus.js).
export function start(bus) {
  const repository = createRepository();
  const publisher = createPublisher(bus);
  const couponService = createCouponService({ repository, publisher });
  return { couponService, routes: routes(couponService) };
}
