import { createRepository } from './repository.js';
import { createPublisher } from './events.js';
import { createReviewService } from './reviewService.js';
import { routes } from './routes.js';

// Puts the reviews service together. `bus` is the shared message bus (see shared/bus.js).
export function start(bus) {
  const repository = createRepository();
  const publisher = createPublisher(bus);
  const reviewService = createReviewService({ repository, publisher });
  return { reviewService, routes: routes(reviewService) };
}
