// Errors the inventory service can answer with. `status` is the HTTP status the route sends back.
export class StockItemError extends Error {
  constructor(message, status = 400, details = {}) {
    super(message);
    this.name = 'StockItemError';
    this.status = status;
    this.details = details;
  }
}

export const notFound = (id) => new StockItemError(`No stockItem with id ${id}`, 404, { id });
export const invalid = (problems) => new StockItemError('Invalid stockItem', 422, { problems });
export const wrongState = (from, to) =>
  new StockItemError(`A stockItem can't go from ${from} to ${to}`, 409, { from, to });
