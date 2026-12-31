// Errors the reviews service can answer with. `status` is the HTTP status the route sends back.
export class ReviewError extends Error {
  constructor(message, status = 400, details = {}) {
    super(message);
    this.name = 'ReviewError';
    this.status = status;
    this.details = details;
  }
}

export const notFound = (id) => new ReviewError(`No review with id ${id}`, 404, { id });
export const invalid = (problems) => new ReviewError('Invalid review', 422, { problems });
export const wrongState = (from, to) =>
  new ReviewError(`A review can't go from ${from} to ${to}`, 409, { from, to });
