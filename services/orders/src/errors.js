// Errors the orders service can answer with. `status` is the HTTP status the route sends back.
export class OrderError extends Error {
  constructor(message, status = 400, details = {}) {
    super(message);
    this.name = 'OrderError';
    this.status = status;
    this.details = details;
  }
}

export const notFound = (id) => new OrderError(`No order with id ${id}`, 404, { id });
export const invalid = (problems) => new OrderError('Invalid order', 422, { problems });
export const wrongState = (from, to) =>
  new OrderError(`A order can't go from ${from} to ${to}`, 409, { from, to });
