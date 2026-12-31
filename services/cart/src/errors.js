// Errors the cart service can answer with. `status` is the HTTP status the route sends back.
export class CartError extends Error {
  constructor(message, status = 400, details = {}) {
    super(message);
    this.name = 'CartError';
    this.status = status;
    this.details = details;
  }
}

export const notFound = (id) => new CartError(`No cart with id ${id}`, 404, { id });
export const invalid = (problems) => new CartError('Invalid cart', 422, { problems });
export const wrongState = (from, to) =>
  new CartError(`A cart can't go from ${from} to ${to}`, 409, { from, to });
