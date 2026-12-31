import { config } from './config.js';
import { notFound, wrongState } from './errors.js';
import { validateCoupon, validatePage } from './validators.js';

// The allowed steps of a coupon: it only moves forward, one step at a time.
const steps = ['planned', 'active', 'ended'];

export function createCouponService({ repository, publisher }) {
  async function get(id) {
    const coupon = await repository.find(id);
    if (!coupon) throw notFound(id);
    return coupon;
  }

  return {
    get,

    async create(input) {
      const coupon = await repository.insert(validateCoupon(input));
      await publisher.created(coupon);
      return coupon;
    },

    async list(query) {
      return repository.list({ ...validatePage(query, config), state: query?.state });
    },

    async moveTo(id, state) {
      const coupon = await get(id);
      const from = steps.indexOf(coupon.state);
      if (steps.indexOf(state) !== from + 1) throw wrongState(coupon.state, state);
      const moved = await repository.update(id, { state });
      await publisher.moved(moved, coupon.state);
      return moved;
    },
  };
}
