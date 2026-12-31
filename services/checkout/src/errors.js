// Errors the checkout service can answer with. `status` is the HTTP status the route sends back.
export class CheckoutError extends Error {
  constructor(message, status = 400, details = {}) {
    super(message);
    this.name = 'CheckoutError';
    this.status = status;
    this.details = details;
  }
}

export const notFound = (id) => new CheckoutError(`No checkout with id ${id}`, 404, { id });
export const invalid = (problems) => new CheckoutError('Invalid checkout', 422, { problems });
export const wrongState = (from, to) =>
  new CheckoutError(`A checkout can't go from ${from} to ${to}`, 409, { from, to });
