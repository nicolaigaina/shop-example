// Errors the promotions service can answer with. `status` is the HTTP status the route sends back.
export class CouponError extends Error {
  constructor(message, status = 400, details = {}) {
    super(message);
    this.name = 'CouponError';
    this.status = status;
    this.details = details;
  }
}

export const notFound = (id) => new CouponError(`No coupon with id ${id}`, 404, { id });
export const invalid = (problems) => new CouponError('Invalid coupon', 422, { problems });
export const wrongState = (from, to) =>
  new CouponError(`A coupon can't go from ${from} to ${to}`, 409, { from, to });
