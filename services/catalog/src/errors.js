// Errors the catalog service can answer with. `status` is the HTTP status the route sends back.
export class ProductError extends Error {
  constructor(message, status = 400, details = {}) {
    super(message);
    this.name = 'ProductError';
    this.status = status;
    this.details = details;
  }
}

export const notFound = (id) => new ProductError(`No product with id ${id}`, 404, { id });
export const invalid = (problems) => new ProductError('Invalid product', 422, { problems });
export const wrongState = (from, to) =>
  new ProductError(`A product can't go from ${from} to ${to}`, 409, { from, to });
