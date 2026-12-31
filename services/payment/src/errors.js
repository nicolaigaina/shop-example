// Errors the payment service can answer with. `status` is the HTTP status the route sends back.
export class ChargeError extends Error {
  constructor(message, status = 400, details = {}) {
    super(message);
    this.name = 'ChargeError';
    this.status = status;
    this.details = details;
  }
}

export const notFound = (id) => new ChargeError(`No charge with id ${id}`, 404, { id });
export const invalid = (problems) => new ChargeError('Invalid charge', 422, { problems });
export const wrongState = (from, to) =>
  new ChargeError(`A charge can't go from ${from} to ${to}`, 409, { from, to });
