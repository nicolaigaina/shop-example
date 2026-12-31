// Errors the accounts service can answer with. `status` is the HTTP status the route sends back.
export class CustomerError extends Error {
  constructor(message, status = 400, details = {}) {
    super(message);
    this.name = 'CustomerError';
    this.status = status;
    this.details = details;
  }
}

export const notFound = (id) => new CustomerError(`No customer with id ${id}`, 404, { id });
export const invalid = (problems) => new CustomerError('Invalid customer', 422, { problems });
export const wrongState = (from, to) =>
  new CustomerError(`A customer can't go from ${from} to ${to}`, 409, { from, to });
