// Errors the shipping service can answer with. `status` is the HTTP status the route sends back.
export class ParcelError extends Error {
  constructor(message, status = 400, details = {}) {
    super(message);
    this.name = 'ParcelError';
    this.status = status;
    this.details = details;
  }
}

export const notFound = (id) => new ParcelError(`No parcel with id ${id}`, 404, { id });
export const invalid = (problems) => new ParcelError('Invalid parcel', 422, { problems });
export const wrongState = (from, to) =>
  new ParcelError(`A parcel can't go from ${from} to ${to}`, 409, { from, to });
